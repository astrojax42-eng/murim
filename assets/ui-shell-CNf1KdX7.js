import{g as dt,r as Ya,c as Qa,i as Nt,d as qe,D as Rs,e as Za,M as xi,f as vi,h as aa,j as Xi,k as Is,l as yi,s as Ue,m as Bs,n as zs,o as Ps,p as Ds,q as oe,t as Ns,u as qs,v as Os,w as Hs,x as _s,y as js,z as Fs,E as Us}from"./sim-core-BGmXgOYo.js";const wi=2,Ne=8,ba=["취권","매화","청풍","혈월","태극","금강","낙화","백운","천뢰","빙백","비도","적월","운무","자하","흑풍","설매","옥봉","화경","청명","일섬","만천","칠성","현빙","무극","호신","신검","유성","벽력","창공","송풍"],xa=["소협","낭자","검객","도사","행자","무승","협객","검수","산인","거사","유협","방랑","수사","낭인","고수","제자","검선","풍객","달인","무인","수호","기협","선객","장로","초수","영웅","맹주","신수","의협","화객"],Gs=["운영자","관리자","어드민","시스템","공지","개발자","테스트서버","시발","씨발","씨팔","시팔","병신","븅신","개새","개세","지랄","존나","좆","미친놈","미친년","닥쳐","꺼져","창녀","걸레","섹스","야동","자지","보지","느금","니애미","엠창","한남","한녀","admin","gm","staff","moderator","system","fuck","shit","bitch","asshole","bastard","dick","pussy","porn","sex","nazi","slut"],Vs=/^[가-힣a-zA-Z0-9]+$/;function Bt(i){return Array.from(i).length}function Qe(i){if(i){let t=2166136261;for(let r=0;r<i.length;r+=1)t^=i.charCodeAt(r),t=Math.imul(t,16777619);return`무명객${1e3+(t>>>0)%9e3}`}return`무명객${Math.floor(1e3+Math.random()*9e3)}`}function Ji(i){for(let e=0;e<8;e+=1){const t=ba[Math.floor(Math.random()*ba.length)]??"매화",a=xa[Math.floor(Math.random()*xa.length)]??"소협",r=`${t}${a}`;if(r!==i)return r}return`${ba[0]}${xa[0]}`}function Fe(i){const e=typeof i=="string"?i:"",t=Bt(e);if(t===0)return{valid:!1,cleaned:e,length:t,error:"닉네임을 입력하시오"};if(/\s/.test(e))return{valid:!1,cleaned:e,length:t,error:"공백은 넣을 수 없다"};if(t<wi)return{valid:!1,cleaned:e,length:t,error:`닉네임은 ${wi}~${Ne}자로 입력하시오`};if(t>Ne)return{valid:!1,cleaned:e,length:t,error:`닉네임은 ${Ne}자 이하로 입력하시오`};if(!Vs.test(e))return{valid:!1,cleaned:e,length:t,error:"한글·영문·숫자만 사용할 수 있다"};const a=e.toLowerCase();for(const r of Gs)if(a.includes(r))return{valid:!1,cleaned:e,length:t,error:"사용할 수 없는 낱말이 포함되어 있다"};return{valid:!0,cleaned:e,length:t}}const va="gupa_survivors_account_v1",Xt={googleEnabled:!1,serverLabel:"TEST 서버",buildVersion:"v0.1"};function Ks(i){const e=i??{},t=e.config&&typeof e.config=="object"?e.config:null,a=t?.auth&&typeof t.auth=="object"?t.auth:null;return{googleEnabled:typeof a?.googleEnabled=="boolean"?a.googleEnabled:Xt.googleEnabled,serverLabel:typeof a?.serverLabel=="string"&&a.serverLabel.trim().length>0?a.serverLabel.trim():Xt.serverLabel,buildVersion:typeof a?.buildVersion=="string"&&a.buildVersion.trim().length>0?a.buildVersion.trim():Xt.buildVersion}}function Et(){return`guest_${Math.floor(1e3+Math.random()*9e3)}`}function ya(){try{const i=window,e=i.__game?.authProvider??i.__game?.auth??i.__GUPA_AUTH_PROVIDER__;if(e&&typeof e=="object")return e}catch{}return null}function Ut(i,e){const a=((i&&typeof i=="object"&&"code"in i?String(i.code??""):"")||String(e??"")).toLowerCase();return a.includes("popup-closed")||a.includes("cancelled")||a.includes("canceled")?{code:"CANCELLED",message:"로그인이 취소되었다"}:a.includes("popup-blocked")||a.includes("popup_blocked")?{code:"POPUP_BLOCKED",message:"팝업이 막혔다 — 다시 누르시오"}:a.includes("already-in-use")||a.includes("already_linked")?{code:"ALREADY_LINKED",message:"이미 다른 기록과 연결된 구글 계정입니다"}:{code:"ERROR",message:"잠시 후 다시 시도하시오"}}class Ws{config;listeners=new Set;session;constructor(e,t){this.config={...Xt,...e},this.session=this.readStoredSession(t)}getConfig(){return{...this.config}}getSession(){return{...this.session}}hasEnteredOnce(){return this.session.mode!=="none"}async signInGoogle(){const e=ya();if(e&&typeof e.signInGoogle=="function")try{const t=await e.signInGoogle();if(t.ok){const r=t.session??(typeof e.getSession=="function"?e.getSession():void 0),o=this.session.displayName,s=r?.displayName&&Fe(r.displayName).valid?r.displayName:o,d=!!(t.hasNickname??r?.hasNickname)||!!s&&!/^무명객\d{4}$/.test(s),c={...this.session,...r,mode:"google",displayName:s,hasNickname:d,signedInAt:Date.now()};return this.session=c,this.persistSession(c),this.emit(),{ok:!0,session:this.getSession(),hasNickname:d}}const a=Ut(t,t.code);return{ok:!1,code:a.code,session:this.getSession(),message:t.message||a.message}}catch(t){const a=Ut(t);return{ok:!1,code:a.code,session:this.getSession(),message:a.message}}return{ok:!1,code:"ERROR",session:this.getSession(),message:"잠시 후 다시 시도하시오"}}async signInGuest(e){const t=this.session.guestId||Et();let a=this.session.displayName||Qe(t);if(typeof e=="string"&&e.length>0){const o=Fe(e);o.valid&&(a=o.cleaned)}const r={mode:"guest",displayName:a,guestId:t,signedInAt:Date.now()};return this.session=r,this.persistSession(r),this.emit(),{ok:!0,session:this.getSession()}}async signOut(){const e=ya();if(e&&typeof e.signOut=="function")try{await e.signOut()}catch{}const t=Et();this.session={mode:"none",displayName:Qe(t),guestId:t};try{window.localStorage.removeItem(va)}catch{}this.emit()}async linkGuestToGoogle(){const e=ya();if(e&&typeof e.linkGuestToGoogle=="function")try{const t=await e.linkGuestToGoogle();if(t.ok){const r=t.session??(typeof e.getSession=="function"?e.getSession():void 0),o={...this.session,...r,mode:"google",displayName:this.session.displayName||r?.displayName||Qe(this.session.guestId),hasNickname:!0,signedInAt:Date.now()};return this.session=o,this.persistSession(o),this.emit(),{ok:!0,session:this.getSession(),message:"구글 계정에 연결되었습니다"}}const a=Ut(t,t.code);return{ok:!1,code:a.code,session:this.getSession(),message:t.message||a.message}}catch(t){const a=Ut(t);return{ok:!1,code:a.code,session:this.getSession(),message:a.message}}return{ok:!1,code:"ERROR",session:this.getSession(),message:"잠시 후 다시 시도하시오"}}async checkNicknameAvailability(e){const t=Fe(e);return t.valid?{available:!0}:{available:!1,reason:t.error}}async setNickname(e){const t=Fe(e);if(!t.valid)return{ok:!1,error:t.error};const a=await this.checkNicknameAvailability(t.cleaned);if(!a.available)return{ok:!1,error:a.reason||"이미 사용 중인 닉네임이다"};const r=this.session.guestId||Et(),o={...this.session,guestId:r,displayName:t.cleaned};return this.session=o,o.mode!=="none"&&this.persistSession(o),this.emit(),{ok:!0,nickname:t.cleaned}}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(){const e=this.getSession();this.listeners.forEach(t=>{try{t(e)}catch{}})}readStoredSession(e){try{const r=window.localStorage.getItem(va);if(r){const o=JSON.parse(r);if(o&&(o.mode==="guest"||o.mode==="google")){const s=typeof o.guestId=="string"&&o.guestId?o.guestId:Et(),d=typeof o.displayName=="string"&&o.displayName!=="게스트"&&Fe(o.displayName).valid?o.displayName:e&&Fe(e).valid?e:Qe(s);return{mode:o.mode,displayName:d,guestId:s,uid:typeof o.uid=="string"?o.uid:void 0,hasNickname:o.hasNickname,signedInAt:typeof o.signedInAt=="number"?o.signedInAt:Date.now()}}}}catch{}const t=Et();return{mode:"none",displayName:e&&Fe(e).valid?e:Qe(t),guestId:t}}persistSession(e){try{window.localStorage.setItem(va,JSON.stringify(e))}catch{}}}function wa(i,e){if(!i||typeof i!="object")return null;const t=i;if(typeof t.characterId!="string"||typeof t.stageId!="string")return null;const a=typeof t.elapsedSec=="number"?t.elapsedSec:typeof t.survivalSec=="number"?t.survivalSec:typeof t.clearTimeSec=="number"?t.clearTimeSec:0,r=typeof t.trainingLevels=="number"?Math.max(0,Math.floor(t.trainingLevels)):typeof t.trainingLevelSum=="number"?Math.max(0,Math.floor(t.trainingLevelSum)):void 0;return{id:typeof t.id=="string"&&t.id?t.id:`e1_${e}`,timestamp:typeof t.timestamp=="number"&&Number.isFinite(t.timestamp)?t.timestamp:Date.now(),characterId:t.characterId,companionId:typeof t.companionId=="string"&&t.companionId?t.companionId:null,stageId:t.stageId,difficultyId:typeof t.difficultyId=="string"&&t.difficultyId?t.difficultyId:"normal",victory:!!t.victory,elapsedSec:Math.max(0,a),kills:typeof t.kills=="number"&&Number.isFinite(t.kills)?Math.max(0,Math.floor(t.kills)):0,silverEarned:typeof t.silverEarned=="number"&&Number.isFinite(t.silverEarned)?Math.max(0,Math.floor(t.silverEarned)):0,level:typeof t.level=="number"&&Number.isFinite(t.level)?Math.max(1,Math.floor(t.level)):1,trainingLevels:r,isDaily:!!t.isDaily,isLegacyBuild:!!t.isLegacyBuild,versionUnverified:!!t.versionUnverified,versionNote:typeof t.versionNote=="string"?t.versionNote:void 0}}function Ys(){const i=[];try{const e=window,t=e.__game?.leaderboard?.recent?.(100);if(Array.isArray(t))for(const r of t){const o=wa(r,i.length);o&&i.push(o)}const a=e.__game?.getLocalRecords?.();if(Array.isArray(a))for(const r of a){const o=wa(r,i.length);o&&i.push(o)}if(typeof window<"u"&&window.localStorage){const r=window.localStorage.getItem("gupa_survivors_leaderboard_v1");if(r){const o=JSON.parse(r),s=Array.isArray(o)?o:o&&typeof o=="object"&&Array.isArray(o.entries)?o.entries:[];for(const d of s){const c=wa(d,i.length);c&&i.push(c)}}}}catch{}return i}function Qs(i){const e=new Set,t=new Set,a=[],r=[...Ys(),...i.bestRecords??[]],o=Object.values(i.upgrades??{}).reduce((s,d)=>s+Math.max(0,Math.floor(d||0)),0);for(const s of r){const d=`${s.characterId}:${s.stageId}:${Math.round(s.elapsedSec)}:${s.kills}:${s.victory?1:0}`;s.id&&e.has(s.id)||t.has(d)||(s.id&&e.add(s.id),t.add(d),a.push({...s,companionId:s.companionId??null,trainingLevels:typeof s.trainingLevels=="number"?s.trainingLevels:o}))}return a}function Tt(i,e,t){let r=Qs(i).slice();return t.category==="fastestClear"?(r=r.filter(o=>o.victory),t.stageId&&t.stageId!=="all"&&(r=r.filter(o=>o.stageId===t.stageId)),r.sort((o,s)=>o.elapsedSec-s.elapsedSec||s.kills-o.kills||s.timestamp-o.timestamp)):t.category==="bestTime"?(t.stageId&&t.stageId!=="all"&&(r=r.filter(o=>o.stageId===t.stageId)),r.sort((o,s)=>s.elapsedSec-o.elapsedSec||Number(s.victory)-Number(o.victory)||s.kills-o.kills||s.timestamp-o.timestamp)):t.category==="mostKills"?(t.stageId&&t.stageId!=="all"&&(r=r.filter(o=>o.stageId===t.stageId)),r.sort((o,s)=>s.kills-o.kills||s.elapsedSec-o.elapsedSec||s.timestamp-o.timestamp)):(t.characterId&&t.characterId!=="all"&&(r=r.filter(o=>o.characterId===t.characterId)),r.sort((o,s)=>Number(s.victory)-Number(o.victory)||s.elapsedSec-o.elapsedSec||s.kills-o.kills||s.timestamp-o.timestamp)),r.map((o,s)=>({rank:s+1,id:o.id,nickname:e,characterId:o.characterId,companionId:o.companionId??null,stageId:o.stageId,difficultyId:o.difficultyId,victory:o.victory,elapsedSec:o.elapsedSec,kills:o.kills,level:o.level,trainingLevels:o.trainingLevels??0,timestamp:o.timestamp,isMe:!0,isLegacyBuild:!!o.isLegacyBuild,versionUnverified:!!o.versionUnverified,versionNote:o.versionNote||""}))}function Zs(i,e,t){const a=Tt(i,e,{category:"bestTime",stageId:"all"}),r=Tt(i,e,{category:"mostKills",stageId:"all"}),o=t.victory?Tt(i,e,{category:"fastestClear",stageId:t.stageId}):[],s=g=>g.characterId===t.characterId&&g.stageId===t.stageId&&g.victory===t.victory&&Math.abs(g.elapsedSec-t.elapsedSec)<1.5&&g.kills===t.kills,d=g=>{const h=g.find(s);return h?h.rank:null},c=d(a),u=d(r),p=t.victory?d(o):null;return{totalLocalRuns:a.length,bestTimeRank:c,mostKillsRank:u,fastestClearRank:p,isNewPersonalBest:c===1||u===1||p===1}}const es="gupa_survivors_coupons_v1",Ra=4,Xa=20,Xs=5,ki=3e4;function At(i){return i.replace(/\s+/g,"").toUpperCase().replace(/[^A-Z0-9-]/g,"").slice(0,Xa)}function ts(i){return i.length>=Ra&&i.length<=Xa&&/^[A-Z0-9-]+$/.test(i)}function Js(i){return!i||i.length===0?"보상 지급":i.map(e=>e.label?e.label:e.type==="silver"||e.type==="gold"?`은자 ${e.amount.toLocaleString("ko-KR")}냥`:e.type==="reroll"||e.type==="rerollTicket"?`새로고침권 ${e.amount}장`:`${e.type} +${e.amount}`).join(" · ")}function Ja(i){const e=[];if(Array.isArray(i.rewards))for(const t of i.rewards)!t||typeof t.amount!="number"||t.amount<=0||e.push({type:t.type==="gold"?"silver":t.type,amount:Math.floor(t.amount),label:t.label});if(e.length===0){const t=Math.floor(i.silver??i.gold??0);t>0&&e.push({type:"silver",amount:t});const a=Math.floor(i.rerolls??0);a>0&&e.push({type:"reroll",amount:a})}return e}function as(){try{const i=window.localStorage.getItem(es);if(!i)return[];const e=JSON.parse(i);return Array.isArray(e)?e.filter(t=>!!(t&&typeof t=="object"&&typeof t.prefix4=="string")).slice(0,30):[]}catch{return[]}}function en(i,e,t=Date.now()){const a=as(),o=[{prefix4:At(i).slice(0,4),redeemedAt:t,rewardSummary:Js(e),rewards:e},...a].slice(0,30);try{window.localStorage.setItem(es,JSON.stringify(o))}catch{}return o}function tn(){try{const i=window,e=i.__game?.couponProvider??i.__game?.coupons??i.__GUPA_COUPON_PROVIDER__;if(e&&typeof e.redeem=="function")return e}catch{}return null}async function is(i){const e=At(i);if(!ts(e))return{ok:!1,code:e,reason:"invalid_format"};const t=tn();if(t)try{const a=await t.redeem(e);return{...a,code:e,rewards:Ja(a)}}catch{return{ok:!1,code:e,reason:"error"}}return{ok:!1,code:e,reason:"not_found"}}const an=[{id:"all",label:"전체"},{id:"survival",label:"생존"},{id:"combat",label:"전투"},{id:"stage",label:"장"},{id:"sect",label:"문파"},{id:"build",label:"빌드"},{id:"event",label:"사건"},{id:"meta",label:"수련"},{id:"challenge",label:"도전"}];let mt=null,ka=null;async function Si(){return mt||(ka||(ka=fetch("./data/achievements.json",{cache:"no-store"}).then(i=>i.ok?i.json():[]).then(i=>(mt=Array.isArray(i)?i:[],mt)).catch(()=>(mt=[],[]))),ka)}function sn(){return mt??[]}const $i={rank1:1,rank2:2,rank3:3,rank4:4,rank5:5,rank6:6,rank7:7};function nn(i,e,t){const a=i.condition,r=Math.max(1,a.target??1);let o=0;switch(a.type){case"totalRuns":o=e.stats.totalRuns;break;case"surviveSec":o=Math.floor(e.stats.bestSurvivalSec);break;case"totalClears":o=e.stats.totalClears;break;case"runKills":o=e.stats.bestKills;break;case"totalKills":o=e.stats.totalKills;break;case"clearStage":o=a.stage&&e.clearedStages[a.stage]?.cleared?1:0;break;case"clearStageDifficulty":o=a.stage&&a.difficulty&&e.clearedStages[a.stage]?.clearedDifficulties.includes(a.difficulty)?1:0;break;case"clearDifficulty":o=Object.values(e.clearedStages).some(c=>a.difficulty?c.clearedDifficulties.includes(a.difficulty):!1)?1:0;break;case"clearStagesDifficultyCount":o=Object.values(e.clearedStages).filter(c=>a.difficulty?c.clearedDifficulties.includes(a.difficulty):!1).length;break;case"clearChar":o=a.char&&(e.characterMastery[a.char]?.clears??0)>0?1:0;break;case"uniqueCharClears":o=Object.values(e.characterMastery).filter(c=>c.clears>0).length;break;case"totalEvolutions":o=e.stats.totalEvolutions;break;case"runEvolutions":o=e.stats.bestRunEvolutions;break;case"uniqueEvolutions":o=e.discoveredEvolutions.length;break;case"runLevel":o=e.stats.bestLevel;break;case"eventSuccess":o=a.event?e.stats.eventSuccessCounts[a.event]??0:0;break;case"eventSuccessTotal":o=Object.values(e.stats.eventSuccessCounts).reduce((c,u)=>c+u,0);break;case"trainingLevelsTotal":o=Object.values(e.upgrades).reduce((c,u)=>c+u,0);break;case"trainingMaxedCount":{o=Ya(t).filter(u=>Qa(e,u.id)>=u.maxLevel).length;break}case"totalGoldEarned":o=e.stats.totalSilverEarned;break;case"anyMasteryRank":{const c=$i[a.rank??"rank4"]??4;o=Math.max(1,...Object.values(e.characterMastery).map(p=>$i[dt(p.score).id]??1))>=c?1:0;break}case"dailyClears":o=e.stats.dailyClears;break;default:o=e.claimedAchievements.includes(i.id)?r:0;break}const s=o>=r,d=e.claimedAchievements.includes(i.id);return{def:i,current:Math.min(r,Math.max(0,o)),target:r,completed:s,claimed:d}}function on(i,e){if(i.claimedAchievements.includes(e.id))return null;let t=i.silver;const a=[...i.unlockedCharacters];return e.reward.type==="gold"&&typeof e.reward.amount=="number"?t+=Math.max(0,Math.floor(e.reward.amount)):e.reward.type==="unlockCharacter"&&e.reward.id&&(a.includes(e.reward.id)||a.push(e.reward.id)),{...i,updatedAt:Date.now(),silver:t,unlockedCharacters:a,claimedAchievements:[...i.claimedAchievements,e.id]}}function n(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function rn(i){const e=(i||"").replace(/[\s「」『』()\[\]'".,!?·…~]+$/g,"");if(!e)return"을";const t=e[e.length-1],a=t.charCodeAt(0);return a>=44032&&a<=55203?(a-44032)%28!==0?"을":"를":"013678".includes(t)?"을":"2459".includes(t)?"를":"을"}function le(i){const e=Math.max(0,Math.floor(i)),t=Math.floor(e/60),a=e%60;return`${String(t).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function F(i){return Math.round(i).toLocaleString("ko-KR")}function ot(i){const e=Math.max(0,Math.round(i));return e>=1e6?`${(e/1e6).toFixed(1)}백만`:e>=1e4?`${(e/1e4).toFixed(1)}만`:e.toLocaleString("ko-KR")}function Ia(i,e){const t=Math.max(0,Math.min(e,i));return`${"★".repeat(t)}${"☆".repeat(Math.max(0,e-t))}`}function yt(i){const e=i.replace("#","");if(e.length!==6)return"#ffffff";const t=parseInt(e.slice(0,2),16),a=parseInt(e.slice(2,4),16),r=parseInt(e.slice(4,6),16);return(.299*t+.587*a+.114*r)/255>.62?"#121622":"#ffffff"}function ut(i,e){const t=i.replace("#","");if(t.length!==6)return`rgba(229, 138, 165, ${e})`;const a=parseInt(t.slice(0,2),16),r=parseInt(t.slice(2,4),16),o=parseInt(t.slice(4,6),16);return`rgba(${a}, ${r}, ${o}, ${e})`}function zt(i){return i&&i.replace(/고정 시드/g,"오늘 판 번호").replace(/쿨다운/g,"재사용 대기")}function ei(i,e=22){if(!i)return"";const t=zt(i).replace(/\r\n/g,`
`).trim();if(!t)return"";const a=[];for(const r of t.split(`
`)){const o=r.trim();if(o){if(o.length<=e){a.push(o);continue}if(o.includes(" — ")){const s=o.split(" — ").map(d=>d.trim()).filter(Boolean);for(const d of s)a.push(...Ba(d,e));continue}a.push(...Ba(o,e))}}return a.join(`
`)}function Ba(i,e){if(i.length<=e)return[i];const t=i.replace(/([.!?])\s+/g,`$1
`).split(`
`).map(r=>r.trim()).filter(Boolean),a=[];for(const r of t){if(r.length<=e){a.push(r);continue}const o=r.indexOf(", ");o>=6&&r.length-o-2>=6?(a.push(r.slice(0,o+1).trim()),a.push(...Ba(r.slice(o+2).trim(),e))):a.push(r)}return a}function ra(i,e=24){const t=ei(i,e);return n(t).replace(/((?:Lv\s*\d+\s*→\s*\d+)|(?:\d+성\s*→\s*\d+성)|(?:[가-힣]{1,6}\([+-]?\d[\d.,]*(?:%|냥|초|분|회|명|개|장|점|m|성|단계|중첩|자루|발|타)\)(?:에서|으로|까지|부터|을|를|이|가|은|는|의|에|로|과|와|도|만)?)|(?:\([+-]?\d[\d.,]*(?:%|냥|초|분|회|명|개|장|점|m|성|단계|중첩|자루|발|타)\)(?:에서|으로|까지|부터|을|를|이|가|은|는|의|에|로|과|와|도|만)?)|(?:[+-]?\d[\d.,]*(?:%|냥|초|분|회|명|개|장|점|m|성|단계|중첩|자루|발|타)(?:에서|으로|까지|부터|을|를|이|가|은|는|의|에|로|과|와|도|만)?)|(?:\d{1,2}:\d{2}))/g,'<span class="u1-nowrap">$1</span>')}function Sa(i){const e=zt(i||"").trim();if(!e)return{descText:"",statRows:[]};const t=e.split(/\s*[·\n]\s*/).map(s=>s.trim()).filter(Boolean),a=[],r=[],o=/^([가-힣A-Za-z\s]{1,12}?)\s+((?:[+-]?\d[\d.,]*(?:%|초|m|회|개|발)?)(?:\s*→\s*[+-]?\d[\d.,]*(?:%|초|m|회|개|발)?)?)$/;for(const s of t){const d=s.match(o);d&&s.length<=24?a.push({label:d[1].trim(),value:d[2].trim()}):r.push(s)}return{descText:r.join(`
`),statRows:a}}function Mi(i,e=12){if(i&&typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate(e)}catch{}}function L(i,e=20){const t=`width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;switch(i){case"pause":return`<svg ${t}><rect x="6.5" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" stroke="none"/><rect x="13.7" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" stroke="none"/></svg>`;case"play":return`<svg ${t}><path d="M7.5 4.8L19.5 12L7.5 19.2Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`;case"back":return`<svg ${t}><path d="M15 5l-7 7 7 7"/></svg>`;case"chevronLeft":return`<svg ${t}><path d="M15 6l-6 6 6 6"/></svg>`;case"chevronRight":return`<svg ${t}><path d="M9 6l6 6-6 6"/></svg>`;case"check":return`<svg ${t}><path d="M5 12.5l4.5 4.5L19 7.5" stroke-width="2.4"/></svg>`;case"tap":return`<svg ${t}><path d="M9 11V5.8a1.5 1.5 0 0 1 3 0V10"/><path d="M12 10V8.5a1.5 1.5 0 0 1 3 0V11"/><path d="M15 11V9.8a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.2a5.5 5.5 0 0 1-4.8-2.9l-1.9-3.6a1.5 1.5 0 0 1 2.5-1.6L9 14.5"/><circle cx="10.5" cy="4.2" r="2.6" stroke-width="1.3" opacity="0.45"/></svg>`;case"close":return`<svg ${t}><path d="M6 6l12 12M18 6L6 18"/></svg>`;case"settings":return`<svg ${t}><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.2M12 19v2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M2.8 12H5M19 12h2.2M5.2 18.8l1.6-1.6M17.2 6.8l1.6-1.6"/></svg>`;case"records":return`<svg ${t}><path d="M6 4h9a3 3 0 0 1 3 3v13l-6-3-6 3V7a3 3 0 0 1 3-3z"/><path d="M9.5 9h5M9.5 12.5h3.5"/></svg>`;case"dash":return`<svg ${t}><path d="M4 15c3-5 7-8 14-9-2 5-4 8-8 10"/><path d="M5 19c4-1 8-2 13-1"/><path d="M3 10h5"/></svg>`;case"ultimate":return`<svg ${t}><path d="M12 2.5l2.5 5.9 6.3 1.2-4.6 4.3 1.2 6.3L12 17l-5.4 3.2 1.2-6.3-4.6-4.3 6.3-1.2z" fill="currentColor" opacity="0.22"/><path d="M12 2.5l2.5 5.9 6.3 1.2-4.6 4.3 1.2 6.3L12 17l-5.4 3.2 1.2-6.3-4.6-4.3 6.3-1.2z"/></svg>`;case"moon":return`<svg ${t}><path d="M19.5 14.2A7.8 7.8 0 0 1 9.8 4.5a7.8 7.8 0 1 0 9.7 9.7z" fill="currentColor" stroke="none"/></svg>`;case"sun":return`<svg ${t}><circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none"/><path d="M12 2.5v2.6M12 18.9v2.6M5.2 5.2l1.8 1.8M17 17l1.8 1.8M2.5 12h2.6M18.9 12h2.6M5.2 18.8L7 17M17 7l1.8-1.8"/></svg>`;case"skull":return`<svg ${t}><path d="M5 11a7 7 0 1 1 14 0c0 2.5-1.2 4.3-2.5 5.2V19a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-2.8C6.2 15.3 5 13.5 5 11z" fill="currentColor" opacity="0.16"/><path d="M5 11a7 7 0 1 1 14 0c0 2.5-1.2 4.3-2.5 5.2V19a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-2.8C6.2 15.3 5 13.5 5 11z"/><circle cx="9.2" cy="11.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="14.8" cy="11.5" r="1.2" fill="currentColor" stroke="none"/></svg>`;case"silver":return`<svg ${t}><circle cx="12" cy="12" r="8.2" fill="currentColor" opacity="0.2"/><circle cx="12" cy="12" r="8.2"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.8"/></svg>`;case"lock":return`<svg ${t}><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`;case"reroll":return`<svg ${t}><path d="M20 11a8 8 0 1 0-2.1 5.4"/><path d="M20 4v7h-7"/></svg>`;case"banish":return`<svg ${t}><circle cx="12" cy="12" r="8.5"/><path d="M6.5 6.5l11 11"/></svg>`;case"beacon":return`<svg ${t}><path d="M8 20h8M9.5 20l1-8h3l1 8"/><path d="M12 3c2 2.4 3 4.3 2 6.2-.7 1.3-3.3 1.3-4 0-1-1.9 0-3.8 2-6.2z" fill="currentColor" opacity="0.3"/><path d="M12 3c2 2.4 3 4.3 2 6.2-.7 1.3-3.3 1.3-4 0-1-1.9 0-3.8 2-6.2z"/></svg>`;case"ally":return`<svg ${t}><circle cx="12" cy="7.5" r="3.2"/><path d="M5.5 19.5c.8-3.6 3.2-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/></svg>`;case"plaque":return`<svg ${t}><rect x="4" y="6" width="16" height="12" rx="2"/><path d="M8 10h8M9 14h6"/></svg>`;case"ward":return`<svg ${t}><polygon points="12,3 20,12 12,21 4,12"/><circle cx="12" cy="12" r="2.3" fill="currentColor" stroke="none"/></svg>`;case"training":return`<svg ${t}><path d="M5 19L19 5M14 5h5v5"/><path d="M7.5 13.5l3 3M4.5 16.5l3 3"/></svg>`;case"arrow":return`<svg ${t}><path d="M12 4l6 8h-4v8h-4v-8H6z" fill="currentColor" stroke="none"/></svg>`;case"chest":return`<svg ${t}><rect x="3.5" y="7" width="17" height="12" rx="2.2" fill="currentColor" opacity="0.2"/><rect x="3.5" y="7" width="17" height="12" rx="2.2"/><path d="M3.5 11.5h17M10.5 11.5v2.5h3v-2.5"/></svg>`;case"download":return`<svg ${t}><path d="M12 4v11M8 11l4 4 4-4M5 19h14"/></svg>`;case"upload":return`<svg ${t}><path d="M12 15V4M8 8l4-4 4 4M5 19h14"/></svg>`;case"fullscreen":return`<svg ${t}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>`;case"musicOn":return`<svg ${t}><path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5" fill="currentColor" opacity="0.28"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5" fill="currentColor" opacity="0.28"/><circle cx="17.5" cy="16" r="2.5"/></svg>`;case"musicOff":return`<svg ${t}><path d="M9 18V9.5M9 6l11-2v9.5" opacity="0.6"/><circle cx="6.5" cy="18" r="2.5" opacity="0.6"/><circle cx="17.5" cy="16" r="2.5" opacity="0.6"/><path d="M3.5 3.5l17 17" stroke-width="2.3"/></svg>`;case"sfxOn":return`<svg ${t}><path d="M11 5L6 9H3v6h3l5 4V5z" fill="currentColor" opacity="0.25"/><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.8a9 9 0 0 1 0 12.4"/></svg>`;case"sfxOff":return`<svg ${t}><path d="M11 5L6 9H3v6h3l5 4V5z" opacity="0.6"/><path d="M3.5 3.5l17 17" stroke-width="2.3"/></svg>`;case"plumSword":case"plum24":case"petalStorm":case"fallingPetals":return`<svg ${t}><path d="M4 20L19 5M14 5h5v5"/><circle cx="16.5" cy="14.5" r="2.2" fill="currentColor" opacity="0.4"/><circle cx="9" cy="8" r="1.8" fill="currentColor" opacity="0.4"/></svg>`;case"arhatStaff":case"shaolinStaff":case"buddhaPalm":case"ironBell":case"staff":return`<svg ${t}><path d="M5 19L19 5" stroke-width="2.5"/><circle cx="12" cy="12" r="7.5" stroke-dasharray="4 3"/></svg>`;case"drunkenStaff":case"fireBomb":case"flame":return`<svg ${t}><path d="M12 3c3.5 3.6 5.5 6.8 4.2 10.6A5.6 5.6 0 0 1 12 19a5.6 5.6 0 0 1-4.2-5.4C6.8 10 9 6.6 12 3z" fill="currentColor" opacity="0.28"/><path d="M12 3c3.5 3.6 5.5 6.8 4.2 10.6A5.6 5.6 0 0 1 12 19a5.6 5.6 0 0 1-4.2-5.4C6.8 10 9 6.6 12 3z"/></svg>`;case"taijiSword":case"swordOrbit":case"orbit":return`<svg ${t}><circle cx="12" cy="12" r="8"/><path d="M12 4a4 4 0 0 1 0 8 4 4 0 0 0 0 8"/><circle cx="12" cy="8" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="16" r="1.2" fill="currentColor" stroke="none"/></svg>`;case"flyingDagger":case"chainDart":case"projSpeed":return`<svg ${t}><path d="M4 18l5-5m0 0l9-7-7 9m-2-2l4 4"/></svg>`;case"palmWind":case"fistGale":case"lionRoar":case"heavyBlade":case"area":return`<svg ${t}><path d="M4 12h8M12 6c4 1.5 6 4 6 6s-2 4.5-6 6"/><path d="M15 4c3.5 2 5 4.7 5 8s-1.5 6-5 8" opacity="0.55"/></svg>`;case"guardAura":case"ironShirt":case"armor":return`<svg ${t}><path d="M12 3l7 3v5.5c0 4.6-3 7.8-7 9.5-4-1.7-7-4.9-7-9.5V6z" fill="currentColor" opacity="0.2"/><path d="M12 3l7 3v5.5c0 4.6-3 7.8-7 9.5-4-1.7-7-4.9-7-9.5V6z"/></svg>`;case"thunderTalisman":case"lightningSlash":case"crit":return`<svg ${t}><path d="M13 2L5 13h6l-1 9 9-12h-6z" fill="currentColor" opacity="0.24"/><path d="M13 2L5 13h6l-1 9 9-12h-6z"/></svg>`;case"frostPalm":return`<svg ${t}><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><circle cx="12" cy="12" r="2.4"/></svg>`;case"poisonMist":return`<svg ${t}><circle cx="9" cy="14" r="4" fill="currentColor" opacity="0.22"/><circle cx="15" cy="13" r="4.5" fill="currentColor" opacity="0.22"/><path d="M6 16a3.5 3.5 0 0 1 2-6.5 4.5 4.5 0 0 1 8.5 1A3.2 3.2 0 0 1 18 16.5H6z"/></svg>`;case"afterimage":case"lightStep":case"speed":case"swiftBlade":case"cooldown":return`<svg ${t}><path d="M3 8h10M5 12h13M7 16h11"/><path d="M16 9l4 3-4 3"/></svg>`;case"innerPower":case"might":return`<svg ${t}><circle cx="12" cy="12" r="3.5" fill="currentColor" opacity="0.3"/><circle cx="12" cy="12" r="7.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22"/></svg>`;case"meditation":case"regen":case"longevity":case"hp":case"revival":return`<svg ${t}><path d="M12 20s-7-4.4-7-10a4.2 4.2 0 0 1 7-3.1A4.2 4.2 0 0 1 19 10c0 5.6-7 10-7 10z" fill="currentColor" opacity="0.22"/><path d="M12 20s-7-4.4-7-10a4.2 4.2 0 0 1 7-3.1A4.2 4.2 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`;case"absorb":case"pickup":return`<svg ${t}><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/><path d="M5 12a7 7 0 0 1 7-7M19 12a7 7 0 0 1-7 7M8 12a4 4 0 0 1 4-4M16 12a4 4 0 0 1-4 4"/></svg>`;case"chain":case"fate":case"growth":case"startLevel":return`<svg ${t}><path d="M12 3l2.2 4.8L19 9l-3.6 3.5.9 5-4.3-2.4-4.3 2.4.9-5L5 9l4.8-1.2z"/></svg>`;case"greed":return`<svg ${t}><circle cx="12" cy="12" r="8" fill="currentColor" opacity="0.2"/><circle cx="12" cy="12" r="8"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.8"/></svg>`;default:return`<svg ${t}><path d="M5 19L18 6M14 5l5 5M6 14l4 4"/></svg>`}}function ln(i,e,t="#e6ecf8"){const a={huashan:`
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
  `}function cn(){return`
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
  `}const dn="gupa_e1_last_cloud_sync_v1";function za(i=15){return`<svg class="u1-google-g-svg" width="${i}" height="${i}" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="11.5" fill="#ffffff"/>
    <path fill="#EA4335" d="M12 6.6c1.5 0 2.8.52 3.85 1.52l2.88-2.88C16.96 3.6 14.68 2.6 12 2.6 8.33 2.6 5.16 4.7 3.62 7.77l3.35 2.6C7.77 8.15 9.72 6.6 12 6.6z"/>
    <path fill="#4285F4" d="M21.1 12.22c0-.66-.06-1.3-.17-1.92H12v3.68h5.1c-.22 1.18-.9 2.18-1.92 2.86l2.98 2.31c1.74-1.6 2.94-3.97 2.94-6.93z"/>
    <path fill="#FBBC05" d="M6.97 14.37a5.4 5.4 0 0 1 0-4.74l-3.35-2.6a9.42 9.42 0 0 0 0 9.94l3.35-2.6z"/>
    <path fill="#34A853" d="M12 21.4c2.55 0 4.7-.84 6.26-2.25l-2.98-2.31c-.85.57-1.94.92-3.28.92-2.28 0-4.23-1.55-5.03-3.39l-3.35 2.6C5.16 19.3 8.33 21.4 12 21.4z"/>
  </svg>`}function Ei(i=14){return`<svg width="${i}" height="${i}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M6.5 18.5h11a4.5 4.5 0 0 0 .9-8.9A6 6 0 0 0 6.8 8.3 4 4 0 0 0 6.5 18.5z" fill="currentColor" opacity="0.16"/>
    <path d="M6.5 18.5h11a4.5 4.5 0 0 0 .9-8.9A6 6 0 0 0 6.8 8.3 4 4 0 0 0 6.5 18.5z"/>
    <path d="M9.5 13.3l1.9 1.9 3.6-3.7" stroke-width="2.2"/>
  </svg>`}function un(i){if(!i||typeof i!="string")return"";const e=i.trim(),t=e.indexOf("@");if(t<=0||t>=e.length-1)return"";const a=e.slice(0,t),r=e.slice(t+1),o=a.length>=3?3:Math.max(1,a.length-1);return`${a.slice(0,o)}***@${r}`}function $a(i){try{const e=new Date(i),t=String(e.getHours()).padStart(2,"0"),a=String(e.getMinutes()).padStart(2,"0");return`${t}:${a}`}catch{return"--:--"}}function pn(){try{const i=window.localStorage.getItem(dn);if(!i)return null;const e=JSON.parse(i);return!e||typeof e!="object"?null:{at:typeof e.at=="number"&&Number.isFinite(e.at)?e.at:0,uid:typeof e.uid=="string"?e.uid:null,saveOk:!!e.saveOk,saveError:typeof e.saveError=="string"&&e.saveError?e.saveError:null,rankingOk:!!e.rankingOk,writtenBoards:Array.isArray(e.writtenBoards)?e.writtenBoards.map(String):[],skippedBoards:Array.isArray(e.skippedBoards)?e.skippedBoards.map(String):[],rankingError:typeof e.rankingError=="string"&&e.rankingError?e.rankingError:null}}catch{return null}}function ss(i){const e=pn(),t=i.mode==="google",r=window.__GUPA_LEADERBOARD_PROVIDER__?.lastSubmitLog??null;let o=null,s=!1,d=!1,c=t?"다음 판 완료 시 자동 저장":"이 기기에만 저장됨 (구글 연결 시 서버 저장)";if(e&&e.at>0){o=e.at;const h=$a(e.at),f=Date.now()-e.at<12e4;e.saveError?(d=!0,s=!1,c=`저장 실패: ${e.saveError}`):e.saveOk&&(s=!0,c=f?`방금 저장됨 · ${h}`:`마지막 서버 저장 · ${h}`)}let u=!1,p=!1,g="아직 순위 등록 기록 없음";if(e&&(e.rankingError||e.rankingOk)){const h=e.at>0?` · ${$a(e.at)}`:"";if(e.rankingError)p=!0,g=`순위 등록 실패: ${e.rankingError}`;else if(e.rankingOk){u=!0;const f=e.writtenBoards.length||e.skippedBoards.length;g=f>0?`최근 순위 등록 완료 (${f}개 보드${h})`:`최근 순위 등록 완료${h}`}}else if(r&&r.at>0){const h=` · ${$a(r.at)}`;if(r.error)p=!0,g=`순위 등록 실패: ${r.error}`;else{u=!0;const f=r.writtenBoards.length||r.skippedBoards.length;g=f>0?`최근 순위 등록 완료 (${f}개 보드${h})`:`최근 순위 등록 완료${h}`}}return{hasRecord:!!(e&&e.at>0),savedAt:o,saveOk:s,saveIsError:d,saveText:c,rankingOk:u,rankingIsError:p,rankingText:g}}function ia(i=""){return{nickEditing:!1,nickDraft:i,nickComposing:!1,nickNotice:"",nickNoticeErr:!1,linking:!1,confirmSignOut:!1,accountNotice:"",accountNoticeErr:!1}}function ns(i,e,t,a,r){const o=i.mode==="google",s=i.displayName||a("ui.settings.accountGuest"),d=o?un(i.email):"",c=ss(i),u=e?.serverLabel||"",p=o?"구글 계정으로 연결됨":"손님 (이 기기에만 저장)",g=t.nickDraft||s,h=Bt(g),f=t.nickEditing&&r.onChangeNickname?`
        <div class="u1-acc-nick-editor">
          <div class="u1-settings-nick-head">
            <span class="u1-setting-name">${n(a("ui.nickname.editLabel"))}</span>
            <span class="u1-nick-count ${h>Ne?"over":""}" data-ref="accNickCount">${h} / ${Ne}자</span>
          </div>
          <div class="u1-settings-nick-row">
            <input
              type="text"
              class="u1-nick-input u1-settings-nick-input"
              data-ref="accNickInput"
              value="${n(g)}"
              placeholder="${n(a("ui.nickname.placeholder"))}"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              aria-label="${n(a("ui.nickname.label"))}"
            />
            <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-acc-action="nick-random">
              <span>${n(a("ui.nickname.randomBtn"))}</span>
            </button>
            <button type="button" class="u1-btn u1-btn-sect u1-compact-btn" data-acc-action="nick-save">
              <span>${n(a("ui.nickname.saveBtn"))}</span>
            </button>
          </div>
          <div class="u1-setting-desc">${n(a("ui.nickname.ruleHint"))}</div>
        </div>
      `:"",x=t.nickNotice?`<div class="u1-settings-notice ${t.nickNoticeErr?"error":""}" data-ref="accNickNotice">${n(t.nickNotice)}</div>`:"",v=t.accountNotice?`<div class="u1-settings-notice ${t.accountNoticeErr?"error":""}" data-ref="accStatusNotice">${n(t.accountNotice)}</div>`:"",k=o?t.confirmSignOut?`
        <div class="u1-acc-signout-confirm" role="alert">
          <div class="u1-acc-signout-q">로그아웃하시겠습니까? 이 기기의 기록은 그대로 남는다.</div>
          <div class="u1-acc-signout-btns">
            <button type="button" class="u1-btn u1-btn-danger u1-compact-btn" data-acc-action="signout-confirm">
              <span>로그아웃</span>
            </button>
            <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-acc-action="signout-cancel">
              <span>취소</span>
            </button>
          </div>
        </div>
      `:`
        <div class="u1-acc-action-row">
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn u1-acc-signout-btn" data-acc-action="signout-ask">
            <span>로그아웃</span>
          </button>
        </div>
      `:`
      <div class="u1-acc-link-wrap">
        <button type="button" class="u1-btn u1-btn-cta u1-compact-btn u1-acc-link-cta" data-acc-action="link-google" ${t.linking?"disabled":""}>
          ${za(16)}
          <span>${n(t.linking?"구글 계정 연결 중...":"구글 계정에 연결")}</span>
        </button>
        <div class="u1-acc-link-hint">지금까지의 기록을 구글 계정으로 옮긴다</div>
      </div>
    `;return`
    <div class="u1-acc-panel-card ${o?"is-google":"is-guest"}" data-ref="accountCard">
      <div class="u1-acc-status-hero">
        <div class="u1-acc-status-badge ${o?"google":"guest"}">
          ${o?`${za(20)}<span class="u1-acc-online-dot" aria-hidden="true"></span>`:'<span class="u1-acc-guest-badge-pill">손님</span>'}
        </div>
        <div class="u1-acc-status-text">
          <div class="u1-acc-status-headline">${n(p)}</div>
          <div class="u1-acc-status-sub">
            ${d?`<span class="u1-acc-masked-email">${n(d)}</span>`:""}
            ${u?`<span class="u1-test-server-badge compact">${n(u)}</span>`:""}
          </div>
        </div>
      </div>

      <div class="u1-acc-meta-rows">
        <div class="u1-acc-meta-row">
          <span class="u1-acc-meta-k">닉네임</span>
          <div class="u1-acc-meta-v-group">
            <strong class="u1-acc-nick-val">${n(s)}</strong>
            ${r.onChangeNickname?`<button type="button" class="u1-btn u1-btn-glass u1-acc-mini-btn" data-acc-action="toggle-nick-edit">
                     <span>${t.nickEditing?"닫기":"바꾸기"}</span>
                   </button>`:""}
          </div>
        </div>

        <div class="u1-acc-meta-row">
          <span class="u1-acc-meta-k">서버 저장</span>
          <span class="u1-acc-meta-v u1-tabular-num ${c.saveIsError?"err":c.saveOk?"ok":"muted"}" data-ref="accSaveStatus">${n(c.saveText)}</span>
        </div>

        <div class="u1-acc-meta-row">
          <span class="u1-acc-meta-k">순위 등록</span>
          <span class="u1-acc-meta-v u1-tabular-num ${c.rankingIsError?"err":c.rankingOk?"ok":"muted"}" data-ref="accRankingStatus">${n(c.rankingText)}</span>
        </div>
      </div>

      ${f}
      ${x}
      ${k}
      ${v}
    </div>
  `}function os(i,e,t,a,r){i.querySelector('[data-acc-action="toggle-nick-edit"]')?.addEventListener("click",()=>{e.nickEditing=!e.nickEditing,e.nickNotice="",e.nickNoticeErr=!1,r(),e.nickEditing&&i.querySelector('[data-ref="accNickInput"]')?.focus()});const o=i.querySelector('[data-ref="accNickInput"]'),s=i.querySelector('[data-ref="accNickCount"]');if(o){const d=()=>{e.nickDraft=o.value;const c=Bt(o.value);s&&(s.textContent=`${c} / ${Ne}자`,s.classList.toggle("over",c>Ne))};o.addEventListener("compositionstart",()=>{e.nickComposing=!0}),o.addEventListener("compositionend",()=>{e.nickComposing=!1,d()}),o.addEventListener("input",d),o.addEventListener("keydown",c=>{c.key==="Enter"&&!e.nickComposing&&(c.preventDefault(),i.querySelector('[data-acc-action="nick-save"]')?.click())})}i.querySelector('[data-acc-action="nick-random"]')?.addEventListener("click",()=>{e.nickDraft=Ji(),e.nickNotice="",e.nickNoticeErr=!1,r()}),i.querySelector('[data-acc-action="nick-save"]')?.addEventListener("click",()=>{if(!a.onChangeNickname)return;const d=o?o.value:e.nickDraft,c=Fe(d);if(!c.valid){e.nickNotice=c.error||t("ui.nickname.errInvalid"),e.nickNoticeErr=!0,r();return}Promise.resolve(a.onChangeNickname(c.cleaned)).then(u=>{u.ok&&u.nickname?(e.nickDraft=u.nickname,e.nickEditing=!1,e.nickNotice=t("ui.nickname.savedToast",{name:u.nickname}),e.nickNoticeErr=!1):(e.nickNotice=u.error||t("ui.nickname.errInvalid"),e.nickNoticeErr=!0),r()})}),i.querySelector('[data-acc-action="link-google"]')?.addEventListener("click",()=>{!a.onLinkGoogle||e.linking||(e.linking=!0,e.accountNotice="",e.accountNoticeErr=!1,r(),Promise.resolve(a.onLinkGoogle()).then(d=>{e.linking=!1,typeof d=="string"?(e.accountNotice=d,e.accountNoticeErr=!1):(e.accountNotice=d.message||"",e.accountNoticeErr=!d.ok),r()}).catch(()=>{e.linking=!1,e.accountNotice=t("ui.auth.errRetry"),e.accountNoticeErr=!0,r()}))}),i.querySelector('[data-acc-action="signout-ask"]')?.addEventListener("click",()=>{e.confirmSignOut=!0,e.accountNotice="",r()}),i.querySelector('[data-acc-action="signout-cancel"]')?.addEventListener("click",()=>{e.confirmSignOut=!1,r()}),i.querySelector('[data-acc-action="signout-confirm"]')?.addEventListener("click",()=>{e.confirmSignOut=!1,Promise.resolve(a.onSignOut?.()).then(()=>{e.accountNotice="로그아웃했다 — 이 기기의 기록은 그대로 남아 있다",e.accountNoticeErr=!1,r()})})}class gn{el;t;callbacks;openState=!1;state=ia();constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="46",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.setAttribute("aria-label","계정 정보"),this.el.addEventListener("click",a=>{a.target===this.el&&this.close()})}isOpenModal(){return this.openState}open(){const e=this.callbacks.getAuthInfo();this.state=ia(e.session.displayName||""),this.openState=!0,this.el.style.display="flex",this.render()}refresh(){if(!this.openState)return;const e=this.callbacks.getAuthInfo();this.state.nickEditing||(this.state.nickDraft=e.session.displayName||""),this.render()}close(){this.openState&&(this.openState=!1,this.state.confirmSignOut=!1,this.state.nickEditing=!1,this.el.style.display="none",this.el.innerHTML="",this.callbacks.onClose())}render(){const{session:e,config:t}=this.callbacks.getAuthInfo(),a=ns(e,t,this.state,this.t,this.callbacks);this.el.innerHTML=`
      <div class="u1-sheet-panel u1-account-modal-panel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div class="u1-sheet-title">${n(this.t("ui.settings.accountSection")||"계정")}</div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${n(this.t("ui.common.close"))}">
            ${L("close",18)}
          </button>
        </div>
        <div class="u1-sheet-body">
          ${a}
        </div>
      </div>
    `,this.el.querySelector('[data-action="close"]')?.addEventListener("click",()=>this.close()),os(this.el,this.state,this.t,this.callbacks,()=>this.render())}}const Pt=new Map,Rt=new Map,It=new Map,Pa=new Set,Da=new Set;let Na=!1,la=!1,sa={completed:0,total:3,ratio:0,failed:!1,label:"문파를 깨우는 중…"};function hn(i){const e=i.replace(/\\/g,"/").replace(/^\/?assets\//,"");if(e.startsWith("story/")&&/\.(webp|png|jpg|jpeg)$/i.test(e)){const t=e.slice(6),a=t.replace(/\.[^.]+$/,"");Pt.set(a,`./assets/story/${t}`)}else if(e.startsWith("icons/")&&/\.(webp|png)$/i.test(e)){const t=e.slice(6),a=t.replace(/\.[^.]+$/,"");Rt.set(a,`./assets/icons/${t}`)}else if(e.startsWith("portraits/")&&/\.(webp|png|jpg|jpeg)$/i.test(e)){const t=e.slice(10),a=t.replace(/\.[^.]+$/,"");It.set(a,`./assets/portraits/${t}`)}}function rs(i){if(!(!i||typeof i!="object")){for(const[e,t]of Object.entries(i))if(typeof t=="string")Pt.set(e,t.startsWith("/")?t:`./assets/story/${t}`);else if(t&&typeof t=="object"&&typeof t.file=="string"){const a=t.file;Pt.set(e,a.startsWith("/")?a:`./assets/story/${a}`)}}}function Jt(i){if(!i||typeof i!="object")return;const e=i;if(Array.isArray(e.files))for(const t of e.files)typeof t=="string"&&hn(t);if(Array.isArray(e.story)){for(const t of e.story)if(typeof t=="string"){const a=t.includes(".")?t:`${t}.webp`,r=a.replace(/^.*\/|\.[^.]+$/g,"");Pt.set(r,a.startsWith("/")?a:`./assets/story/${a.replace(/^story\//,"")}`)}}else e.story&&typeof e.story=="object"&&rs(e.story);if(Array.isArray(e.icons)){for(const t of e.icons)if(typeof t=="string"){const a=t.includes(".")?t:`${t}.webp`,r=a.replace(/^.*\/|\.[^.]+$/g,"");Rt.set(r,a.startsWith("/")?a:`./assets/icons/${a.replace(/^icons\//,"")}`)}}else if(e.icons&&typeof e.icons=="object"){for(const[t,a]of Object.entries(e.icons))if(typeof a=="string")Rt.set(t,a.startsWith("/")?a:`./assets/icons/${a}`);else if(a&&typeof a=="object"&&typeof a.file=="string"){const r=a.file;Rt.set(t,r.startsWith("/")?r:`./assets/icons/${r}`)}}if(Array.isArray(e.portraits)){for(const t of e.portraits)if(typeof t=="string"){const a=t.includes(".")?t:`${t}.webp`,r=a.replace(/^.*\/|\.[^.]+$/g,"");It.set(r,a.startsWith("/")?a:`./assets/portraits/${a.replace(/^portraits\//,"")}`)}}else if(e.portraits&&typeof e.portraits=="object"){for(const[t,a]of Object.entries(e.portraits))if(typeof a=="string")It.set(t,a.startsWith("/")?a:`./assets/portraits/${a}`);else if(a&&typeof a=="object"&&typeof a.file=="string"){const r=a.file;It.set(t,r.startsWith("/")?r:`./assets/portraits/${r}`)}}}async function fn(i){try{const e=await fetch(i,{cache:"no-store"});return e.ok?await e.json():null}catch{return null}}function ls(){Pa.forEach(i=>{try{i()}catch{}})}function Ma(i,e,t,a=!1){sa={completed:i,total:Math.max(1,e),ratio:Math.max(0,Math.min(1,i/Math.max(1,e))),failed:a,label:t},Da.forEach(r=>{try{r(sa)}catch{}})}function mn(i){return i(sa),Da.add(i),()=>Da.delete(i)}function bn(){return sa}function xn(){Na=!1,la=!1,cs()}function vn(i){Jt(i),la&&ls()}function cs(){if(Na||typeof fetch>"u")return;Na=!0;const i=window;i.__GUPA_REGISTER_ASSETS__=vn;const e=i.__GUPA_ASSET_MANIFEST__;e&&Jt(e);const t=[{url:"./assets/story/story.json",label:"강호를 그리는 중…",ingest:c=>rs(c)},{url:"./assets/icons/icons.json",label:"산문과 비급을 불러오는 중…",ingest:c=>Jt(c)},{url:"./assets/sprites/manifest.json",label:"열 문파를 깨우는 중…",ingest:()=>{}}],a=typeof i.__GUPA_ASSET_MANIFEST_URL__=="string"?i.__GUPA_ASSET_MANIFEST_URL__:"";a&&t.push({url:a,label:"전장 기운을 가다듬는 중…",ingest:c=>Jt(c)});let r=0,o=0;const s=t.length;Ma(0,s,"문파를 깨우는 중…",!1);const d=t.map(c=>fn(c.url).then(u=>{u!==null&&(o+=1,c.ingest(u)),r+=1,Ma(r,s,c.label,!1)}));Promise.all(d).then(()=>{la=!0,Ma(s,s,"혈월의 밤이 열린다",o===0),ls()})}function pt(i){return la?(i(),()=>{}):(Pa.add(i),()=>Pa.delete(i))}function Be(i){return Pt.get(i)??null}function ti(i){return Rt.get(i)??null}function vt(i){return It.get(i)??null}const yn=50,wn=300;let xe={reduceMotion:!1,lowSpec:!1,muted:!1,sfxVolume:.8};function kn(i){const e=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;xe={...xe,...i,reduceMotion:!!((i.reduceMotion??xe.reduceMotion)||e)}}function wt(){return xe}function qa(i){const e=Math.max(0,Math.min(1,i));return 1-Math.pow(1-e,4)}let Ct=null,Oa=null,Ci=!1,Li=0,Ti=0;function ai(){if(typeof window>"u")return null;const i=window.AudioContext||window.webkitAudioContext;if(!i)return null;if(!Ct)try{Ct=new i}catch{return null}return Ct.state==="suspended"&&Ct.resume().catch(()=>{}),Ct}function Sn(){Ci||typeof fetch!="function"||(Ci=!0,fetch("./assets/audio/manifest.json").then(i=>i.ok?i.json():null).then(i=>{const e=i?.sfx?.sfx_ui_confirm;if(!Array.isArray(e)||e.length===0)return null;const t=e.find(a=>a.endsWith(".mp3"))??e[0];return t?fetch(`./assets/audio/sfx/${t}`):null}).then(i=>i&&i.ok?i.arrayBuffer():null).then(i=>{if(!i)return null;const e=ai();return e?e.decodeAudioData(i):null}).then(i=>{i&&(Oa=i)}).catch(()=>{}))}function $n(i=performance.now()){if(xe.muted||xe.sfxVolume<=.01||i-Li<yn)return;Li=i;const e=ai();if(!(!e||e.state!=="running"))try{const t=e.currentTime,a=e.createOscillator(),r=e.createGain();a.type="triangle",a.frequency.setValueAtTime(340,t),a.frequency.exponentialRampToValueAtTime(220,t+.022);const o=Math.min(.06,.045*xe.sfxVolume);r.gain.setValueAtTime(o,t),r.gain.exponentialRampToValueAtTime(8e-4,t+.026),a.connect(r),r.connect(e.destination),a.start(t),a.stop(t+.028)}catch{}}function Mn(i=performance.now()){if(xe.muted||xe.sfxVolume<=.01||i-Ti<65)return;Ti=i,Sn();const e=ai();if(!(!e||e.state!=="running"))try{const t=Math.min(.2,.16*xe.sfxVolume);if(Oa){const s=e.createBufferSource(),d=e.createGain();s.buffer=Oa,d.gain.setValueAtTime(t,e.currentTime),s.connect(d),d.connect(e.destination),s.start(e.currentTime);return}const a=e.currentTime,r=e.createOscillator(),o=e.createGain();r.type="sine",r.frequency.setValueAtTime(660,a),r.frequency.exponentialRampToValueAtTime(310,a+.055),o.gain.setValueAtTime(t,a),o.gain.exponentialRampToValueAtTime(8e-4,a+.068),r.connect(o),o.connect(e.destination),r.start(a),r.stop(a+.072)}catch{}}let En=1;const Ee=new Map,na=new Map;let ct=null;function Cn(){ct!==null||Ee.size===0||(ct=window.requestAnimationFrame(ds))}function oa(){Ee.size===0&&ct!==null&&(window.cancelAnimationFrame(ct),ct=null)}function ds(i){ct=null;const e=[];for(const t of Ee.values()){const a=i-t.startTime-t.delayMs;if(a<0)continue;const r=t.durationMs<=0?1:Math.min(1,a/t.durationMs);try{t.onStep(r,i)}catch{}r>=1&&e.push(t)}for(const t of e){Ee.delete(t.id);try{t.onFinish(!1)}catch{}}Ee.size>0&&(ct=window.requestAnimationFrame(ds))}function Dt(i){const e=En++,t={id:e,scope:i.scope,startTime:performance.now(),durationMs:Math.max(0,i.durationMs),delayMs:Math.max(0,i.delayMs??0),onStep:i.onStep,onFinish:i.onFinish??(()=>{})};return Ee.set(e,t),Cn(),{cancel:()=>{Ee.delete(e),oa()},finishNow:()=>{if(Ee.has(e)){Ee.delete(e);try{t.onStep(1,performance.now()),t.onFinish(!0)}catch{}oa()}}}}function qt(i,e){let t=na.get(i);return t||(t=new Set,na.set(i,t)),t.add(e),()=>{t?.delete(e)}}function us(i){for(const e of Ee.values())if(e.scope===i)return!0;return!1}function ea(i){const e=[];for(const r of Ee.values())r.scope===i&&e.push(r);const t=na.get(i),a=e.length>0||!!(t&&t.size>0);for(const r of e){Ee.delete(r.id);try{r.onStep(1,performance.now()),r.onFinish(!0)}catch{}}if(t){const r=Array.from(t);t.clear();for(const o of r)try{o()}catch{}}return oa(),a}function ne(i){for(const[e,t]of Ee.entries())t.scope===i&&Ee.delete(e);na.delete(i),oa()}function Ln(i){xe.reduceMotion||!i.isConnected||(i.classList.remove("u1-num-pop"),i.offsetWidth,i.classList.add("u1-num-pop"))}function be(i){const e=i.el;e.classList.add("u1-tabular-num");const t=Number.isFinite(i.from)?i.from:0,a=Number.isFinite(i.to)?i.to:0,r=i.format??(h=>Math.round(h).toLocaleString("ko-KR")),o=i.scope??"global",s=i.popOnFinish!==!1,d=i.sound??"tickAndConfirm",c=xe.reduceMotion,u=c?wn:Math.max(120,i.durationMs??950),p=c?0:Math.max(0,i.delayMs??0);if(t===a)return e.textContent=r(a),i.onUpdate?.(a,1),i.onComplete?.(),{cancel:()=>{},finishNow:()=>{}};e.textContent=r(t);let g=e.textContent;return Dt({scope:o,durationMs:u,delayMs:p,onStep:(h,f)=>{if(!e.isConnected)return;const x=qa(h),v=h>=1?a:t+(a-t)*x,k=r(v);k!==g&&(g=k,e.textContent=k,h<1&&(d==="tickOnly"||d==="tickAndConfirm")&&$n(f)),i.onUpdate?.(v,h)},onFinish:h=>{e.isConnected&&(e.textContent=r(a),s&&!h&&Ln(e)),!h&&(d==="confirmOnly"||d==="tickAndConfirm")&&Mn(),i.onComplete?.()}})}function Tn(i){const{el:e,baseTo:t,finalTo:a,badgeEl:r,format:o}=i,s=i.scope??"result",d=xe.reduceMotion;if(a<=t)return r&&r.classList.add("shown"),be({el:e,from:0,to:a,durationMs:i.baseDurationMs??900,delayMs:i.delayMs??0,format:o,scope:s,sound:"tickAndConfirm",onComplete:i.onComplete});let c=null,u=!1,p=!1;const g=()=>{p||(p=!0,f.cancel(),c?.cancel(),e.isConnected&&(e.textContent=o(a)),r&&r.isConnected&&r.classList.add("shown"),i.onComplete?.())},h=qt(s,g),f=be({el:e,from:0,to:t,durationMs:d?160:i.baseDurationMs??780,delayMs:i.delayMs??0,format:o,scope:s,popOnFinish:!1,sound:"tickOnly",onComplete:()=>{u||p||(i.onBaseReach?.(),r&&r.isConnected&&(r.classList.add("shown"),d||(r.classList.remove("u1-bonus-pop"),r.offsetWidth,r.classList.add("u1-bonus-pop"))),c=be({el:e,from:t,to:a,durationMs:d?140:i.bonusDurationMs??500,delayMs:d?0:140,format:o,scope:s,popOnFinish:!0,sound:"tickAndConfirm",onComplete:()=>{p||(p=!0,h(),i.onComplete?.())}}))}});return{cancel:()=>{u=!0,h(),f.cancel(),c?.cancel()},finishNow:g}}function An(i,e,t=9,a="result"){if(xe.reduceMotion||xe.lowSpec||!e||!i.isConnected)return;const r=i.getBoundingClientRect(),o=e.getBoundingClientRect();if(r.width<=0||o.width<=0)return;const s=document.createElement("div");s.className="u1-fx-layer",s.setAttribute("aria-hidden","true"),i.appendChild(s);const d=o.left-r.left+o.width*.52,c=o.top-r.top+o.height*.48,u=r.width*.5,p=Math.min(r.height*.28,Math.max(80,c-120));for(let h=0;h<t;h+=1){const f=document.createElement("span");f.className="u1-coin-particle";const x=(Math.random()-.5)*140,v=(Math.random()-.5)*44,k=u+x,b=p+v,A=d-k,$=c-b,T=h*58;f.style.left=`${k.toFixed(1)}px`,f.style.top=`${b.toFixed(1)}px`,f.style.setProperty("--coin-dx",`${A.toFixed(1)}px`),f.style.setProperty("--coin-dy",`${$.toFixed(1)}px`),f.style.animationDelay=`${T}ms`,s.appendChild(f)}const g=()=>{s.remove()};qt(a,g),Dt({scope:a,durationMs:1150+t*58,onStep:()=>{},onFinish:g})}function Rn(i,e=18,t="result"){if(xe.reduceMotion||xe.lowSpec||!i.isConnected)return;const a=document.createElement("div");a.className="u1-fx-layer",a.setAttribute("aria-hidden","true"),i.appendChild(a);const r=["#f5c66c","#ffe8a3","#e58aa5","#fff4e0","#e04742"];for(let s=0;s<e;s+=1){const d=document.createElement("span");d.className="u1-confetti-piece";const c=6+s/Math.max(1,e-1)*88+(Math.random()-.5)*6,u=(Math.random()-.5)*70,p=Math.round((Math.random()-.5)*540),g=Math.round(Math.random()*480),h=1600+Math.round(Math.random()*700);d.style.left=`${Math.max(2,Math.min(98,c)).toFixed(1)}%`,d.style.background=r[s%r.length],d.style.setProperty("--cf-x",`${u.toFixed(1)}px`),d.style.setProperty("--cf-rot",`${p}deg`),d.style.animationDelay=`${g}ms`,d.style.animationDuration=`${h}ms`,a.appendChild(d)}const o=()=>{a.remove()};qt(t,o),Dt({scope:t,durationMs:2600,onStep:()=>{},onFinish:o})}const In={heukpung:"화산의 매화가 붉은 달 아래 시드는 꼴을 보러 왔다.",blackWind:"화산의 매화가 붉은 달 아래 시드는 꼴을 보러 왔다.",boss_blackwind:"화산의 매화가 붉은 달 아래 시드는 꼴을 보러 왔다.",cheonmyeon:"천 개의 얼굴 중 어느 것이 진짜인지 죽기 전에 맞춰 보거라.",boss_thousandface:"천 개의 얼굴 중 어느 것이 진짜인지 죽기 전에 맞춰 보거라.",cheolhyeol:"쇠보다 단단한 몸으로 소림의 산문을 짓밟아 주마.",boss_ironrakshasa:"쇠보다 단단한 몸으로 소림의 산문을 짓밟아 주마.",eumyang:"음과 양이 뒤집히는 밤, 무당의 검도 부러지리라.",boss_yinyangtwins:"음과 양이 뒤집히는 밤, 무당의 검도 부러지리라.",boss_poisoncrone:"독안개가 금정을 덮기 전에 숨을 거두게 해 주마.",boss_corpseking:"천 년 무덤의 주인을 깨운 대가를 치르거라.",boss_bloodbutterfly:"대숲의 안개 속에서 붉은 날개에 베여 보아라.",boss_ghostbow:"호수 위에서 내 화살비를 피할 곳은 없다.",boss_mountainbear:"협곡째로 무너뜨려 짓이겨 주마.",boss_leftenvoy:"교주 앞을 지나가려면 내 시체를 넘어라.",boss_bloodlord:"백 년의 봉인은 끝났다. 구파일방의 모든 산문을 피로 물들이리라."};function Bn(){return`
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
  `}class zn{el;t;timer=null;typeTimer=null;unsubManifest=null;constructor(e){this.t=e,this.el=document.createElement("div"),this.el.className="u1-boss-intro-layer",this.el.style.display="none",this.el.setAttribute("aria-live","assertive")}show(e){this.hide();const t=e.id.startsWith("miniboss_")||e.id.includes("midboss")||e.id.startsWith("elite_");let a=e.introLine&&e.introLine.trim()||In[e.id]||(t?this.t("ui.bossIntro.midBossQuote"):this.t("ui.bossIntro.defaultQuote"));e.name&&a.startsWith(e.name)&&(a=a.slice(e.name.length).replace(/^\s*[:：]\s*/,"").replace(/^["'“”‘’]+|["'“”‘’]+$/g,"").trim());const r=ei(a,22),o=t||e.id.startsWith("boss_")?e.id:`boss_${e.id}`,s=t?this.t("ui.hud.midBossTag"):this.t("ui.hud.bossTag");this.el.classList.toggle("is-midboss",t),this.el.innerHTML=`
      <div class="u1-boss-intro-card ${t?"midboss":""}" role="status" data-boss-id="${n(e.id)}">
        <div class="u1-boss-intro-portrait" data-ref="bossPortrait">
          ${Bn()}
        </div>
        <div class="u1-boss-intro-copy">
          <div class="u1-boss-intro-seal">
            <span class="u1-boss-intro-dot"></span>
            <span>${n(s)}</span>
          </div>
          <div class="u1-boss-intro-name">${n(e.name)}</div>
          <div class="u1-boss-intro-quote" data-ref="bossQuote">“${n(r)}”</div>
        </div>
      </div>
    `,this.el.style.display="flex";const d=this.el.querySelector('[data-ref="bossQuote"]'),c=`“${r}”`,u=wt().reduceMotion;if(d&&!u&&c.length>2){let h=0;d.textContent="",this.typeTimer=window.setInterval(()=>{if(!d.isConnected){this.typeTimer!==null&&(window.clearInterval(this.typeTimer),this.typeTimer=null);return}h+=1,d.textContent=c.slice(0,h),h>=c.length&&this.typeTimer!==null&&(window.clearInterval(this.typeTimer),this.typeTimer=null)},45),this.el.querySelector(".u1-boss-intro-card")?.addEventListener("click",()=>{this.typeTimer!==null&&(window.clearInterval(this.typeTimer),this.typeTimer=null,d.textContent=c)})}const p=this.el.querySelector('[data-ref="bossPortrait"]'),g=()=>{if(!p||!p.isConnected)return;const h=vt(`${o}_face`)??vt(o)??vt(e.id);if(!h||p.querySelector("img"))return;const f=document.createElement("img");f.className="u1-boss-intro-img",f.alt=e.name,f.decoding="async";const x=()=>{f.classList.add("loaded"),p.classList.add("has-real-portrait"),p.querySelector(".u1-boss-crest-svg")?.remove()};f.onload=x,f.onerror=()=>{p.classList.remove("has-real-portrait"),f.remove()},f.src=h,p.appendChild(f),f.complete&&f.naturalWidth>0&&x()};this.unsubManifest=pt(g),this.timer=window.setTimeout(()=>{this.hide()},t?2200:2600)}hide(){this.timer!==null&&(window.clearTimeout(this.timer),this.timer=null),this.typeTimer!==null&&(window.clearInterval(this.typeTimer),this.typeTimer=null),this.unsubManifest&&(this.unsubManifest(),this.unsubManifest=null),this.el.style.display="none",this.el.innerHTML=""}destroy(){this.hide(),this.el.remove()}}const ps="gupa_last_seen_version_v1",gs={current:"v0.005",entries:[{v:"v0.005",notes:["도입 문구 붓글씨 연출 및 전 화면 줄바꿈·열 정렬 개선","레벨업 카드 가운데 정렬·잘림 제거·상황별 추천 표시 추가","무공 도감·종합 도움말·쿠폰·구글 로그인·강호 순위 통합"]},{v:"v0.004",notes:["운기·발경·파천경 및 문파 이펙트 정리"]},{v:"v0.003",notes:["소두목·조작 개선 및 전투 감각 다듬기"]}]};function ii(i){const e=(i||"").trim();if(!e)return{display:"v0.001",base:"v0.001"};const t=e.split("+")[0]?.trim()||e,a=t.startsWith("v")?t:`v${t}`,r=a.match(/^v\d+\.\d+(?:\.\d+)?/),o=r?r[0]:a;return{display:a,base:o}}function hs(){const i=window,e=i.__GUPA_BUILD_INFO__,t=e?.semver||e?.version||i.__GUPA_APP_VERSION__||e?.buildVersion||"";if(!t)return{version:"",baseVersion:"",label:e?.buildLabel||e?.label||"",build:e?.build||"",time:e?.time||""};const a=ii(t);return{version:a.display,baseVersion:a.base,label:e?.buildLabel||e?.label||"",build:e?.build||"",time:e?.time||""}}let Ie=hs(),rt=null,Gt=null,Ha=!1,Vt=null;const _a=new Set;function Ge(){if(!Ha&&!Ie.version){const i=hs();i.version&&(Ie=i)}if(!Ie.version&&rt?.current){const i=ii(rt.current);return{...Ie,version:i.display,baseVersion:i.base}}return Ie}function Ai(){return rt??gs}function Pn(i){_a.add(i);const e=Ge();return e.version&&i(e),si(),()=>{_a.delete(i)}}async function si(i=!1){if(Ha&&!i)return Ge();if(Gt&&!i)return Gt;const e=(async()=>{try{const t=await fetch(`./version.json?t=${Date.now()}`,{cache:"no-store"});if(t.ok){const a=await t.json(),r=a.semver||a.version||Ie.version;if(r){const o=ii(r);Ie={version:o.display,baseVersion:o.base,label:a.label||Ie.label,build:a.build||Ie.build,time:a.time||Ie.time},Ha=!0;for(const s of _a)try{s(Ie)}catch{}}}}catch{}finally{Gt=null}return Ge()})();return Gt=e,e}async function Dn(i=!1){if(rt&&!i)return rt;if(Vt&&!i)return Vt;const e=(async()=>{try{const t=await fetch(`./data/changelog.json?t=${Date.now()}`,{cache:"no-store"});if(t.ok){const a=await t.json();Array.isArray(a.entries)&&a.entries.length>0&&(rt={current:typeof a.current=="string"?a.current:Ie.baseVersion||a.entries[0].v,updatedAt:typeof a.updatedAt=="string"?a.updatedAt:void 0,entries:a.entries.filter(r=>!!(r&&typeof r.v=="string"&&Array.isArray(r.notes)))})}}catch{}finally{Vt=null}return rt??gs})();return Vt=e,e}function Nn(){try{return localStorage.getItem(ps)||""}catch{return""}}function Ri(i){try{i&&localStorage.setItem(ps,i)}catch{}}function qn(i){const e=i.baseVersion||i.version;return e?Nn()!==e:!1}class On{el;t;onCloseCb;isOpen=!1;versionInfo=Ge();changelog=Ai();constructor(e,t){this.t=e,this.onCloseCb=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop u1-changelog-backdrop",this.el.style.zIndex="48",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",a=>{a.target===this.el&&this.close()})}isOpenModal(){return this.isOpen}open(){this.isOpen=!0,this.versionInfo=Ge(),this.changelog=Ai(),Ri(this.versionInfo.baseVersion||this.versionInfo.version),this.el.style.display="flex",this.render(),Promise.all([si(!0),Dn(!0)]).then(([e,t])=>{this.versionInfo=e,this.changelog=t,Ri(e.baseVersion||t.current||e.version),this.isOpen&&this.render()})}close(){this.isOpen&&(this.isOpen=!1,this.el.style.display="none",this.el.innerHTML="",this.onCloseCb?.())}render(){const e=this.t,t=this.versionInfo,a=this.changelog.entries??[],r=t.baseVersion||this.changelog.current||a[0]?.v||"",o=t.version||this.changelog.current||a[0]?.v||"v0.001",s=a.findIndex(u=>u.v===r),d=s>=0?s:0,c=a.map((u,p)=>{const g=p===d,h=u.notes.slice(0,6).map(x=>`<li class="u1-cl-note">${ra(x,24)}</li>`).join(""),f=u.time?u.time.replace(/\s*KST$/,"").slice(5,16):"";return`
          <article class="u1-cl-entry ${g?"current":""}">
            <div class="u1-cl-entry-head">
              <div class="u1-cl-ver-group">
                <span class="u1-cl-ver-pill u1-tabular-num">${n(u.v)}</span>
                ${g?'<span class="u1-cl-now-tag">현재 판본</span>':""}
              </div>
              ${f?`<span class="u1-cl-time u1-tabular-num">${n(f)}</span>`:""}
            </div>
            <ul class="u1-cl-notes">${h}</ul>
          </article>
        `}).join("");this.el.innerHTML=`
      <div class="u1-sheet-panel u1-cl-panel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div>
            <div class="u1-sheet-title">바뀐 점</div>
            <div class="u1-sheet-sub u1-tabular-num">현재 판본 ${n(o)}${t.label?` · ${n(t.label)}`:""}</div>
          </div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${n(e("ui.common.close"))}">
            ${L("close",18)}
          </button>
        </div>

        <div class="u1-sheet-body">
          <div class="u1-cl-list">${c}</div>
        </div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-sect" data-action="close">
            <span>${n(e("ui.common.confirm"))}</span>
          </button>
        </div>
      </div>
    `,this.el.querySelectorAll('[data-action="close"]').forEach(u=>{u.addEventListener("click",()=>this.close())})}}const Hn=["huashan","shaolin","gaibang","wudang","emei","zhongnan","qingcheng","diancang","kongtong","kunlun"],se={huashan:{id:"huashan",name:"서하",sect:"화산파",title:"매화검수",gender:"f",weaponName:"장검",playstyle:"쾌검·출혈 중첩·치명타",difficulty:1,color:"#e58aa5",secondaryColor:"#2a2427",stats:{maxHp:90,moveSpeed:3.2,critChance:.15},startSkill:"plumSword",sectSkill:"fallingPetals",ultimate:"petalStorm",sprite:"huashan",unlock:{type:"default"}},shaolin:{id:"shaolin",name:"혜강",sect:"소림사",title:"무승",gender:"m",weaponName:"봉",playstyle:"360도 휩쓸기·밀쳐내기·단단함",difficulty:1,color:"#d98a3c",secondaryColor:"#4c2c16",stats:{maxHp:130,moveSpeed:3,damageTakenMult:.9},startSkill:"arhatStaff",sectSkill:"ironBell",ultimate:"buddhaPalm",sprite:"shaolin",unlock:{type:"default"}},gaibang:{id:"gaibang",name:"막동",sect:"개방",title:"취걸",gender:"m",weaponName:"타구봉·술병",playstyle:"불 장판·행운·은자",difficulty:1,color:"#6b9952",secondaryColor:"#5a4431",stats:{maxHp:110,moveSpeed:3.2,luck:1.2,greed:1.15},startSkill:"drunkenStaff",sectSkill:"begging",ultimate:"dragonPalm",sprite:"gaibang",unlock:{type:"default"}},wudang:{id:"wudang",name:"청허",sect:"무당파",title:"도사",gender:"m",weaponName:"송문검",playstyle:"도는 검기·태극 장판(느려짐·반사)",difficulty:2,color:"#4e6b9c",secondaryColor:"#eceae4",stats:{maxHp:100,moveSpeed:3.2,cooldown:.92,duration:1.15},startSkill:"taijiSword",sectSkill:"yinYangZone",ultimate:"wuji",sprite:"wudang",unlock:{type:"clearStage",stage:"ch01"}},emei:{id:"emei",name:"연화",sect:"아미파",title:"검객",gender:"f",weaponName:"세검·아미자",playstyle:"적 사이를 튀는 연쇄·회복",difficulty:2,color:"#a884c9",secondaryColor:"#d9d8e2",stats:{maxHp:95,moveSpeed:3.2,regen:.3},startSkill:"goldenNeedle",sectSkill:"buddhaLight",ultimate:"radiantLight",sprite:"emei",unlock:{type:"clearStage",stage:"ch02"}},zhongnan:{id:"zhongnan",name:"윤도",sect:"종남파",title:"검진사",gender:"m",weaponName:"쌍검",playstyle:"땅에 꽂는 검진(설치)·진 안에서 강함",difficulty:2,color:"#348c84",secondaryColor:"#1f2326",stats:{maxHp:100,moveSpeed:3.1,summonDurationMult:1.25},startSkill:"swordArray",sectSkill:"arrayEye",ultimate:"myriadSwords",sprite:"zhongnan",unlock:{type:"clearStage",stage:"ch03"}},qingcheng:{id:"qingcheng",name:"소율",sect:"청성파",title:"풍검",gender:"f",weaponName:"연검",playstyle:"돌아오는 바람 칼날·적 모으기",difficulty:2,color:"#46a88a",secondaryColor:"#eef3f1",stats:{maxHp:100,moveSpeed:3.2,projSpeed:1.15,pickup:1.44},startSkill:"windBlade",sectSkill:"whirlwind",ultimate:"stormThunder",sprite:"qingcheng",unlock:{type:"clearStage",stage:"ch04"}},diancang:{id:"diancang",name:"위진",sect:"점창파",title:"사일검",gender:"m",weaponName:"세장검",playstyle:"먼 적·정예 저격, 일직선 관통",difficulty:3,color:"#d48238",secondaryColor:"#25314d",stats:{maxHp:90,moveSpeed:3.2,eliteDamageMult:1.25},startSkill:"sunPiercer",sectSkill:"weakSpot",ultimate:"settingSun",sprite:"diancang",unlock:{type:"clearStage",stage:"ch05"}},kongtong:{id:"kongtong",name:"철우",sect:"공동파",title:"권사",gender:"m",weaponName:"맨주먹(철 팔찌)",playstyle:"체력을 깎아 폭발, 맞을수록 강함",difficulty:3,color:"#a63a35",secondaryColor:"#8d5b3e",stats:{maxHp:140,moveSpeed:3.1,armor:2},startSkill:"heartbreakerFist",sectSkill:"reverseBlood",ultimate:"bloodRampage",sprite:"kongtong",unlock:{type:"clearStage",stage:"ch06"}},kunlun:{id:"kunlun",name:"설아",sect:"곤륜파",title:"운룡객",gender:"f",weaponName:"한광검",playstyle:"질주할수록 강함·번개 직선 베기",difficulty:3,color:"#5faee3",secondaryColor:"#e6eff7",stats:{maxHp:85,moveSpeed:3.6,stillDamagePenalty:.2},startSkill:"lightningSlash",sectSkill:"cloudDragonStep",ultimate:"eightFoldDragon",sprite:"kunlun",unlock:{type:"clearStage",stage:"ch07"}}},Ze={plumSword:"매화검",fallingPetals:"낙화",petalStorm:"만천화우",arhatStaff:"나한봉",ironBell:"금종조",buddhaPalm:"금강 여래장",drunkenStaff:"취타봉",begging:"동냥",dragonPalm:"용음 파천장",taijiSword:"태극검",yinYangZone:"양의진",wuji:"무극",goldenNeedle:"금정자",buddhaLight:"불광",radiantLight:"불광 보조",swordArray:"검진",arrayEye:"진안",myriadSwords:"만검귀종",windBlade:"청풍인",whirlwind:"선풍",stormThunder:"풍뢰",sunPiercer:"사일검",weakSpot:"약점 간파",settingSun:"낙일",heartbreakerFist:"파심권",reverseBlood:"역혈",bloodRampage:"혈기 폭주",lightningSlash:"섬전참",cloudDragonStep:"운룡보",eightFoldDragon:"운룡 팔전"},_n={ch01:["혈풍 선봉장","흑도 부관"],ch02:["백면 암살두목","화약 총관"],ch03:["철갑 파문승","혈철 수문장"],ch04:["음기 주술장","양염 호법"],ch05:["녹독 약사","만독 총독"],ch06:["석관 강시장","음혼 부적사"],ch07:["대숲 배신자","적접 호위장"],ch08:["창산 저격장","철시 총대장"],ch09:["황토 철권장","균열 거한"],ch10:["한빙 마검장","설풍 호법장"],ch11:["적월 제단장","혈천 친위총장"]},Ae=[{id:"ch01",order:1,name:"화산 매화림",guardianSect:"화산파",bossName:"흑풍도객",storyLine:"붉은 달이 뜨고 첫 습격. 산문 앞 매화림을 지켜라.",durationSec:600,playableInCurrentBuild:!0},{id:"ch02",order:2,name:"낙양 밤 저잣거리",guardianSect:"개방",bossName:"천면귀",storyLine:"거지들 소문으로 열 곳이 동시에 당했음을 안다.",durationSec:600,playableInCurrentBuild:!0},{id:"ch03",order:3,name:"숭산 소림 산문",guardianSect:"소림사",bossName:"철혈나찰",storyLine:"장경각을 노리는 무리. 봉인의 정체가 드러난다.",durationSec:600,playableInCurrentBuild:!0},{id:"ch04",order:4,name:"무당 해검지",guardianSect:"무당파",bossName:"음양쌍귀",storyLine:"봉인은 열 산문의 기운으로 서 있었다.",durationSec:600,playableInCurrentBuild:!0},{id:"ch05",order:5,name:"아미 금정",guardianSect:"아미파",bossName:"독수모모",storyLine:"독안개 속 다친 제자들을 지키는 밤.",durationSec:600,playableInCurrentBuild:!0},{id:"ch06",order:6,name:"종남 옛 능 숲",guardianSect:"종남파",bossName:"시해왕",storyLine:"강시의 근원인 옛 무덤을 봉쇄하라.",durationSec:600,playableInCurrentBuild:!0},{id:"ch07",order:7,name:"청성 대숲",guardianSect:"청성파",bossName:"혈접부인",storyLine:"안개 낀 대숲과 문파 안의 배신자.",durationSec:600,playableInCurrentBuild:!0},{id:"ch08",order:8,name:"점창 창산 호숫가",guardianSect:"점창파",bossName:"귀궁",storyLine:"물 위의 싸움과 쏟아지는 화살비.",durationSec:600,playableInCurrentBuild:!0},{id:"ch09",order:9,name:"공동 황토 협곡",guardianSect:"공동파",bossName:"파산거웅",storyLine:"무너지는 협곡, 봉인이 반쯤 깨진다.",durationSec:600,playableInCurrentBuild:!0},{id:"ch10",order:10,name:"곤륜 설산",guardianSect:"곤륜파",bossName:"혈천 좌사",storyLine:"봉인지 바로 앞. 열 제자가 모인다.",durationSec:600,playableInCurrentBuild:!0},{id:"ch11",order:11,name:"혈월 봉인지",guardianSect:"구파일방 전원",bossName:"혈천교주",storyLine:"마지막 밤. 20분 특별 결전.",durationSec:1200,playableInCurrentBuild:!0}];function ca(i,e,t){const a=Ae.find(h=>h.id===i)??Ae[0],r=e?.[i],o=r?.duration||a.durationSec||600,s=r?.bossAt||o,d=r?.boss||`boss_${i}`,c=r?.boss&&t?.[r.boss]?.name||a.bossName,u=[],p=r?.midBosses,g=_n[i]??["첫 소두목","둘째 소두목"];return Array.isArray(p)&&p.length>0?p.forEach((h,f)=>{const x=t?.[h.enemy]?.name||g[f]||`소두목 ${f+1}`;u.push({atSec:Math.max(1,Math.round(h.at)),enemyId:h.enemy,name:x,kind:"midboss",ordinal:f+1})}):(u.push({atSec:180,enemyId:`miniboss_${i}_a`,name:t?.[`miniboss_${i}_a`]?.name||g[0],kind:"midboss",ordinal:1}),u.push({atSec:390,enemyId:`miniboss_${i}_b`,name:t?.[`miniboss_${i}_b`]?.name||g[1],kind:"midboss",ordinal:2})),u.push({atSec:Math.max(1,Math.round(s)),enemyId:d,name:c,kind:"boss",ordinal:0}),u.sort((h,f)=>h.atSec-f.atSec),u}function jn(i){const e=Math.max(1,Math.round(i)),t=Math.floor(e/60),a=e%60;return t<=0?`${a}초`:a===0?`${t}분`:`${t}분 ${a}초`}function gt(i){const e=[];for(const t of Hn){const a=se[t],r=i?.[t];e.push({...a,...r??{},id:t,stats:r?.stats?{...r.stats}:{...a.stats},unlock:r?.unlock??a.unlock})}return e}function fs(i){return Ae.map(e=>{const t=i?.[e.id];return t?{...e,name:t.name||e.name,durationSec:t.duration||e.durationSec,playableInCurrentBuild:!0}:e})}function Oe(i){const e=Ae.find(t=>t.id===i);return e?`${e.order}장 ${e.name}`:i}const ta=new Map;function Fn(i,e="hero"){const t=e==="avatar"?"_face":"";return`./assets/portraits/${encodeURIComponent(i)}${t}.webp`}function de(i,e,t,a,r,o=!1){const s=Fn(i,a),d=ta.get(s);let c="u1-portrait-avatar";a==="fullbleed"?c="u1-portrait-fullbleed":a==="hero"&&(c="u1-portrait-hero-box"),o&&(c+=" locked");const u=d==="missing"?"":`<img class="u1-portrait-img ${d==="loaded"?"loaded":""}" data-portrait-src="${n(s)}" alt="${n(r)}" decoding="async" />`;return`
    <div class="${c}" style="--p-color:${n(e)}">
      <div class="u1-portrait-fallback">${ln(i,e,t)}</div>
      ${u}
    </div>
  `}function ze(i){i.querySelectorAll("img[data-portrait-src]").forEach(t=>{const a=t.dataset.portraitSrc;if(!a)return;const r=ta.get(a);if(r==="missing"){t.remove();return}if(r==="loaded"){t.src=a,t.classList.add("loaded"),t.parentElement?.classList.add("has-photo");return}const o=()=>{ta.set(a,"loaded"),t.isConnected&&(t.classList.add("loaded"),t.parentElement?.classList.add("has-photo"))};t.onload=o,t.onerror=()=>{ta.set(a,"missing"),t.isConnected&&t.remove()},t.src=a,t.complete&&t.naturalWidth>0&&o()})}const Un="어둠이 가장 짙은 혈월 아래, 진짜 고수들의 밤이 시작된다.",Gn=["ui.loading.quote1","ui.guide.dash","ui.guide.move.pc","ui.guide.autoAttack","ui.guide.ultimate","ui.guide.levelUp","ui.guide.evolution","ui.guide.telegraph","ui.guide.qiCharge","ui.guide.postDash","ui.guide.event.beacon","ui.guide.event.ally","ui.guide.event.plaque","ui.guide.event.ward"],Ii=["빠르게 쓸어넘겨 경공으로 회피하고, 절초가 차면 E 키로 펼치시오.","무공 6성과 짝 심법을 모은 뒤 비급 상자를 열면 오의로 각성한다.","잠시 멈춰 서면 기운이 모여 다음 공격이 한층 강해진다.","경공 회피 직후 이어지는 첫 타격에 강한 일격이 실린다.","동행 없이 독행으로 출진하면 은자·경험·절초 충전 보너스를 얻는다.","동행 문파를 데려가면 절기 60%를 공유하고 3분마다 합격기로 돕는다.","화산파는 빠른 쾌검과 출혈 매화 폭발로 몰려드는 적을 베어 넘긴다.","소림사는 묵직한 봉술과 금종조 방어로 버티기에 능하다.","바닥에 붉은 예고선이 뜨면 곧 강한 공격이 떨어진다. 경공으로 피하시오.","봉화대·사형제·현판·결계석 사건을 지켜 내면 은자와 비급 상자를 얻는다."];function ms(i){const e=new Set,t=[],a=i("ui.loading.quote1"),r=a&&a!=="ui.loading.quote1"?a:Un;e.add(r),t.push(r);for(const o of Gn){let s=i(o);o==="ui.guide.dash"&&s.includes("경공 단추로")&&(s=Ii[0]),s&&s!==o&&!e.has(s)&&(e.add(s),t.push(s))}for(const o of Ii)e.has(o)||(e.add(o),t.push(o));return t}function Bi(i,e){return i>=100?"혈월의 밤이 열린다":e&&i>8&&i<98?e:i<28?"문파를 깨우는 중…":i<58?"강호를 그리는 중…":i<86?"산문과 비급을 불러오는 중…":"혈월 아래 결전을 준비하는 중…"}function Vn(){try{const i=new URLSearchParams(window.location.search);if(i.get("splash")==="1"||i.get("splash")==="true")return!0;const e=["char","stage","bot","t","god","rule","perf","stacktest","screen"];for(const t of e)if(i.has(t))return!1;return!0}catch{return!0}}function Kn(i,e,t=!1){const a=document.getElementById("boot-loader");if(!Vn())return a&&(a.classList.add("boot-hidden"),a.remove()),{setReduceMotion(){},setExternalProgress(){},showError(){},dismiss(){},destroy(){}};let r=!1,o=null,s=!1;try{const V=new URLSearchParams(window.location.search);r=V.get("splash")==="1"||V.get("splash")==="true";const Q=V.get("splashPct");if(r&&Q!==null&&Q!==""){const ve=Number(Q);Number.isFinite(ve)&&(o=Math.max(0,Math.min(100,ve)))}s=V.get("loaderError")==="1"}catch{}const d=a??document.createElement("div");a||(d.id="boot-loader",d.setAttribute("role","status"),d.setAttribute("aria-live","polite"),d.innerHTML=`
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
    `,document.body.appendChild(d)),d.classList.remove("boot-hidden"),d.classList.toggle("reduce-motion",t);const c=d.querySelector("#boot-fill"),u=d.querySelector("#boot-pct"),p=d.querySelector("#boot-stage"),g=d.querySelector("#boot-slow"),h=d.querySelector("#boot-retry"),f=d.querySelector("#boot-tip"),x=ms(e);let v=0;f&&x[v]&&(f.textContent=x[v]);let k=!1,b=!1,A=!1,$=o!==null?o:12,T=o!==null?o:22,q=Bi($),S=null,y=null,C=null,z=null,N=null,O=null;const I=window,P=I.__GUPA_BOOT_START_MS__??Date.now();typeof I.__GUPA_BOOT_SLOW_TIMER__=="number"&&(window.clearTimeout(I.__GUPA_BOOT_SLOW_TIMER__),I.__GUPA_BOOT_SLOW_TIMER__=void 0);const D=()=>{const V=Math.max(0,Math.min(100,$)),Q=Math.round(V);c&&(c.style.width=`${V.toFixed(1)}%`),u&&(u.textContent=`${Q}%`),p&&!b&&(p.textContent=Bi(Q,q))},G=V=>{b=!0,p&&(p.textContent=V||"불러오기에 실패했습니다. 통신 상태를 확인해 주세요."),g&&g.classList.remove("visible"),h&&h.classList.add("visible")},w=()=>{k||b||(k=!0,T=100,$=100,q="혈월의 밤이 열린다",D(),S!==null&&(window.cancelAnimationFrame(S),S=null),z!==null&&(window.clearTimeout(z),z=null),N!==null&&(window.clearInterval(N),N=null),y=window.setTimeout(()=>{d.classList.add("boot-fade-out"),C=window.setTimeout(()=>{d.remove()},310)},180))},M=()=>{if(k||b)return;if(o!==null){$=o,D();return}const V=A?100:Math.min(96,Math.max(T,$+.08)),Q=V-$;if(Math.abs(Q)>.05?$+=Q*(A?.24:.12):$=V,D(),A&&$>=99.4&&!r){w();return}S=window.requestAnimationFrame(M)},j=Math.max(50,8e3-(Date.now()-P));z=window.setTimeout(()=>{!k&&!b&&g&&g.classList.add("visible")},j),x.length>1&&f&&(N=window.setInterval(()=>{k||!f.isConnected||(f.classList.add("swapping"),window.setTimeout(()=>{v=(v+1)%x.length,f.textContent=x[v],f.classList.remove("swapping")},210))},3200));const U=V=>{if(k||o!==null)return;if(V.failed){G();return}const Q=20+V.ratio*75;T=Math.max(T,Q),q=V.label};U(bn());const H=mn(U),ie=pt(()=>{b||(A=!0,o===null&&(T=100,r||(O=window.setTimeout(w,260))))}),ee=V=>{if(k||o!==null)return;const Q=V.detail;if(Q){if(Q.error){G(Q.error);return}typeof Q.ratio=="number"&&Number.isFinite(Q.ratio)&&(T=Math.max(T,Math.max(0,Math.min(100,Q.ratio*100)))),Q.stage&&(q=Q.stage)}};return window.addEventListener("gupa:load-progress",ee),h?.addEventListener("click",V=>{V.stopPropagation(),b=!1,h.classList.remove("visible"),g&&g.classList.remove("visible"),T=20,$=15,q="다시 불러오는 중…",D(),xn(),S=window.requestAnimationFrame(M)}),D(),s?G():S=window.requestAnimationFrame(M),{setReduceMotion(V){d.classList.toggle("reduce-motion",V)},setExternalProgress(V,Q){k||o!==null||(T=Math.max(T,Math.max(0,Math.min(100,V*100))),Q&&(q=Q))},showError(V){G(V)},dismiss(){w()},destroy(){k=!0,H(),ie(),window.removeEventListener("gupa:load-progress",ee),S!==null&&window.cancelAnimationFrame(S),y!==null&&window.clearTimeout(y),C!==null&&window.clearTimeout(C),z!==null&&window.clearTimeout(z),N!==null&&window.clearInterval(N),O!==null&&window.clearTimeout(O),d.remove()}}}class Wn{el;t;active=!1;displayedPct=0;targetPct=0;shownAt=0;readyPending=!1;rafId=null;slowTimer=null;fadeTimer=null;maxSafetyTimer=null;fillEl=null;pctEl=null;stageEl=null;slowEl=null;retryBtn=null;constructor(e){this.t=e,this.el=document.createElement("div"),this.el.className="u1-chap-loader",this.el.style.display="none",this.el.setAttribute("role","status"),this.el.setAttribute("aria-live","polite")}isActive(){return this.active}show(e){this.clearTimers(),this.active=!0,this.readyPending=!1,this.displayedPct=10,this.targetPct=42,this.shownAt=Date.now();const t=Ae.find(h=>h.id===e.stageId)??Ae[0],a=e.data.characters[e.characterId]??se[e.characterId]??se.huashan,r=e.companionId?e.data.characters[e.companionId]??se[e.companionId]??null:null,o=this.t(`ui.stageSelect.diff.${e.difficultyId}`),s=Be(`${e.stageId}_1`)??Be(`${e.stageId}_thumb`),d=ms(this.t),c=d[Math.floor(Date.now()/1e3)%d.length]??d[0],u=de(e.characterId,a.color,a.secondaryColor,"avatar",a.name),p=r&&e.companionId?`<div class="u1-chap-ally-chip" style="--ally-color:${n(r.color)}">
           <span class="u1-chap-ally-avatar">${de(e.companionId,r.color,r.secondaryColor,"avatar",r.name)}</span>
           <span>동행 · ${n(r.sect)} ${n(r.name)}</span>
         </div>`:'<div class="u1-chap-ally-chip solo"><span>독행 출진</span></div>';this.el.innerHTML=`
      <div class="u1-chap-loader-bg"${s?` style="background-image:url('${n(s)}')"`:""} aria-hidden="true"></div>
      <div class="u1-chap-loader-vignette" aria-hidden="true"></div>
      <div class="u1-chap-loader-center">
        <div class="u1-chap-portrait-ring" style="--sect-color:${n(a.color)}">
          ${u}
        </div>
        <div class="u1-chap-order-pill">제 ${t.order} 장 · ${n(o)}</div>
        <div class="u1-chap-title">${n(t.name)}</div>
        <div class="u1-chap-sect-sub">${n(a.sect)} ${n(a.name)}</div>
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
        <span class="boot-tip-text">${n(c)}</span>
      </div>
    `,ze(this.el),this.fillEl=this.el.querySelector('[data-ref="fill"]'),this.pctEl=this.el.querySelector('[data-ref="pct"]'),this.stageEl=this.el.querySelector('[data-ref="stage"]'),this.slowEl=this.el.querySelector('[data-ref="slow"]'),this.retryBtn=this.el.querySelector('[data-ref="retry"]'),this.retryBtn?.addEventListener("click",()=>{e.onRetry?e.onRetry():window.location.reload()}),this.el.classList.remove("visible","leaving"),this.el.style.display="flex",window.requestAnimationFrame(()=>{this.active&&this.el.classList.add("visible")}),this.slowTimer=window.setTimeout(()=>{this.active&&this.slowEl&&this.slowEl.classList.add("visible")},8e3),this.maxSafetyTimer=window.setTimeout(()=>{this.active&&this.markReady()},12e3);const g=()=>{if(!this.active)return;const f=(this.readyPending?100:Math.min(92,Math.max(this.targetPct,this.displayedPct+.45)))-this.displayedPct;this.displayedPct+=Math.abs(f)>.1?f*(this.readyPending?.28:.14):f;const x=Math.max(0,Math.min(100,Math.round(this.displayedPct)));if(this.fillEl&&(this.fillEl.style.width=`${this.displayedPct.toFixed(1)}%`),this.pctEl&&(this.pctEl.textContent=`${x}%`),this.stageEl&&(x>=100?this.stageEl.textContent="출진 준비 완료":x>=65?this.stageEl.textContent="강호와 적 무리를 배치하는 중…":this.stageEl.textContent="전장으로 향하는 중…"),this.readyPending&&this.displayedPct>=99.2&&Date.now()-this.shownAt>=320){this.fadeOutAndHide();return}this.rafId=window.requestAnimationFrame(g)};this.rafId=window.requestAnimationFrame(g)}markReady(){!this.active||this.readyPending||(this.readyPending=!0,this.targetPct=100)}showError(e){this.active&&(this.stageEl&&(this.stageEl.textContent=e||"전장을 불러오지 못했습니다."),this.slowEl&&this.slowEl.classList.remove("visible"),this.retryBtn&&this.retryBtn.classList.add("visible"))}hideImmediate(){this.clearTimers(),this.active=!1,this.readyPending=!1,this.el.classList.remove("visible","leaving"),this.el.style.display="none",this.el.innerHTML=""}fadeOutAndHide(){this.clearTimers(),this.active=!1,this.fillEl&&(this.fillEl.style.width="100%"),this.pctEl&&(this.pctEl.textContent="100%"),this.stageEl&&(this.stageEl.textContent="출진 준비 완료"),this.el.classList.remove("visible"),this.el.classList.add("leaving"),this.fadeTimer=window.setTimeout(()=>{this.el.style.display="none",this.el.classList.remove("leaving"),this.el.innerHTML=""},310)}clearTimers(){this.rafId!==null&&(window.cancelAnimationFrame(this.rafId),this.rafId=null),this.slowTimer!==null&&(window.clearTimeout(this.slowTimer),this.slowTimer=null),this.fadeTimer!==null&&(window.clearTimeout(this.fadeTimer),this.fadeTimer=null),this.maxSafetyTimer!==null&&(window.clearTimeout(this.maxSafetyTimer),this.maxSafetyTimer=null)}destroy(){this.hideImmediate(),this.el.remove()}}const Yn={plumSword:{bg1:"#e58aa5",bg2:"#6e2340",kind:"weapon",glyph:'<path d="M5 19L18 6M14 5l5 1-1 5M7 14l3 3"/><circle cx="8" cy="7" r="2.2" fill="#fff" stroke="none"/><circle cx="17.5" cy="15.5" r="1.6" fill="#ffd9e6" stroke="none"/>'},arhatStaff:{bg1:"#e09a42",bg2:"#6b3810",kind:"weapon",glyph:'<path d="M5 19L19 5"/><circle cx="12" cy="12" r="8" stroke-dasharray="10 4"/><circle cx="17.5" cy="6.5" r="2" fill="#fff"/>'},drunkStaff:{bg1:"#7ab356",bg2:"#2d4f1d",kind:"weapon",glyph:'<path d="M4 19L13 5"/><path d="M16 9a2.5 2.5 0 0 1 2 4.2 3.2 3.2 0 1 1-4.2 0A2.5 2.5 0 0 1 16 9Z" fill="rgba(255,255,255,0.22)"/>'},taijiSword:{bg1:"#5982ba",bg2:"#1b2f52",kind:"weapon",glyph:'<circle cx="12" cy="12" r="7.5"/><path d="M12 4.5a3.75 3.75 0 0 1 0 7.5 3.75 3.75 0 0 0 0 7.5"/><circle cx="12" cy="8.2" r="1.2" fill="#fff" stroke="none"/><circle cx="12" cy="15.8" r="1.2" fill="#1b2f52" stroke="#fff"/>'},goldenNeedle:{bg1:"#c59be8",bg2:"#4d2775",kind:"weapon",glyph:'<path d="M4 18L11 11L9 7L20 5"/><path d="M6 20l4-4M14 14l6-6"/><circle cx="19" cy="6" r="1.5" fill="#ffe899" stroke="none"/>'},swordArray:{bg1:"#2fa89c",bg2:"#0f4742",kind:"weapon",glyph:'<ellipse cx="12" cy="18" rx="8" ry="2.8"/><path d="M9 4v13M15 5v12M7 8h4M13 9h4"/>'},azureWindBlade:{bg1:"#4fd1a5",bg2:"#125943",kind:"weapon",glyph:'<path d="M5 15c2-7 10-10 15-7-4 2-6 6-5 11-4-1-8-2-10-4Z" fill="rgba(255,255,255,0.22)"/><path d="M4 9c3-3 8-4 12-3"/>'},sunPiercer:{bg1:"#e8703c",bg2:"#6e230d",kind:"weapon",glyph:'<circle cx="12" cy="12" r="5" fill="rgba(255,255,255,0.18)"/><path d="M3 12h18M17 8l4 4-4 4"/>'},heartBreakerFist:{bg1:"#bd3333",bg2:"#4d0e12",kind:"weapon",glyph:'<path d="M7 13V8a1.5 1.5 0 0 1 3 0v2M10 10V7a1.5 1.5 0 0 1 3 0v3M13 10V8a1.5 1.5 0 0 1 3 0v5c0 4-2.5 6-5.5 6S6 17 6 13Z" fill="rgba(255,255,255,0.2)"/><path d="M17 5l3-1M18 10l3 1"/>'},lightningSlash:{bg1:"#4dbef0",bg2:"#104970",kind:"weapon",glyph:'<path d="M15 3L6 13h5l-2 8 9-10h-5l2-8Z" fill="rgba(255,255,255,0.24)"/>'},fallingPetals:{bg1:"#f082a8",bg2:"#7a1f45",kind:"sect",glyph:'<circle cx="12" cy="7" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="16.8" cy="10.5" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="15" cy="16.2" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="9" cy="16.2" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="7.2" cy="10.5" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="12" cy="12" r="1.8" fill="#fff" stroke="none"/>'},goldenBell:{bg1:"#e6a53e",bg2:"#70410b",kind:"sect",glyph:'<path d="M7 16c0-5 2-9 5-9s5 4 5 9H7Z" fill="rgba(255,255,255,0.24)"/><path d="M5 16h14M10 19h4M12 5v2"/>'},begging:{bg1:"#72b851",bg2:"#274d18",kind:"sect",glyph:'<path d="M7 11c-2 2-2 8 5 8s7-6 5-8l-2-3H9l-2 3Z" fill="rgba(255,255,255,0.22)"/><path d="M9 6l3 2 3-2"/><circle cx="12" cy="14" r="2"/>'},yinYangField:{bg1:"#5b88c9",bg2:"#1a2e52",kind:"sect",glyph:'<ellipse cx="12" cy="14" rx="8.5" ry="5"/><path d="M12 9c2 1.8-2 8.2 0 10M8 5l2 3M16 5l-2 3"/>'},buddhaLight:{bg1:"#c799f0",bg2:"#4f247a",kind:"sect",glyph:'<path d="M12 5c2.5 3 2.5 7 0 10-2.5-3-2.5-7 0-10Z" fill="rgba(255,255,255,0.28)"/><path d="M12 15c3-2 7-2 8 1-3 2-6 2-8 1-2 1-5 1-8-1 1-3 5-3 8-1Z" fill="rgba(255,255,255,0.18)"/>'},arrayEye:{bg1:"#2db5a7",bg2:"#0c4743",kind:"sect",glyph:'<path d="M3 12c2.5-4.2 5.8-6 9-6s6.5 1.8 9 6c-2.5 4.2-5.8 6-9 6s-6.5-1.8-9-6Z"/><circle cx="12" cy="12" r="2.8" fill="#fff"/>'},whirlwind:{bg1:"#44cf9e",bg2:"#10543e",kind:"sect",glyph:'<path d="M4 7h15M6 11h12M8 15h8M10 19h4"/>'},weakpointSight:{bg1:"#e36934",bg2:"#6b200a",kind:"sect",glyph:'<circle cx="12" cy="12" r="7"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle cx="12" cy="12" r="2" fill="#fff" stroke="none"/>'},reverseBlood:{bg1:"#b82828",bg2:"#47090d",kind:"sect",glyph:'<path d="M12 19.5s-7-4.4-7-9.3A4.1 4.1 0 0 1 12 7.5a4.1 4.1 0 0 1 7 2.7c0 4.9-7 9.3-7 9.3Z" fill="rgba(255,255,255,0.22)"/><path d="M8 12h2l1.5-2.5L13 14l1.5-2H16"/>'},cloudDragonStep:{bg1:"#54c2f2",bg2:"#13476b",kind:"sect",glyph:'<path d="M5 17c3 0 4-3 7-3h7l-2 4H6"/><path d="M7 10l4-4 2 2 5-3"/>'},flyingDagger:{bg1:"#6fa6eb",bg2:"#1f3b6e",kind:"weapon",glyph:'<path d="M4 20l5-5M9 15l10-10-4 10-6 0Z" fill="rgba(255,255,255,0.28)"/>'},palmWind:{bg1:"#50b8f0",bg2:"#16446e",kind:"weapon",glyph:'<path d="M6 14v-5M9 13V7M12 13V7M15 14V9"/><path d="M6 14c0 3 2.5 5 5.5 5s5-2 5.5-5"/><path d="M18 8c1.6 2 1.6 6 0 8"/>'},guardAura:{bg1:"#49c79b",bg2:"#124d3b",kind:"weapon",glyph:'<circle cx="12" cy="12" r="8" stroke-dasharray="8 3"/><circle cx="12" cy="12" r="4.5" fill="rgba(255,255,255,0.22)"/>'},swordOrbit:{bg1:"#5ec9f2",bg2:"#16456b",kind:"weapon",glyph:'<circle cx="12" cy="12" r="7" stroke-dasharray="5 3"/><path d="M12 3v5M19 15l-4-2M5 15l4-2"/>'},thunderTalisman:{bg1:"#e6c235",bg2:"#63490b",kind:"weapon",glyph:'<rect x="7" y="4" width="10" height="16" rx="2" fill="rgba(255,255,255,0.16)"/><path d="M13 7l-3 5h3l-2 5"/>'},fireBomb:{bg1:"#f26538",bg2:"#6e1c0a",kind:"weapon",glyph:'<circle cx="11" cy="14" r="5.5" fill="rgba(255,255,255,0.24)"/><path d="M14.5 9.5c1-2.5 3-3.5 4.5-3.5"/><circle cx="19" cy="6" r="1.4" fill="#ffe680" stroke="none"/>'},chainDart:{bg1:"#8598b8",bg2:"#29354d",kind:"weapon",glyph:'<path d="M5 18c3-1 5-3 6-6s3-5 6-6"/><path d="M15 5l5 1-3 4-2-5Z" fill="#fff"/><circle cx="6" cy="18" r="2"/>'},frostPalm:{bg1:"#47ccf0",bg2:"#114a6b",kind:"weapon",glyph:'<path d="M12 4v16M4 12h16M6.5 6.5l11 11M17.5 6.5l-11 11"/><circle cx="12" cy="12" r="2.2" fill="#fff"/>'},poisonMist:{bg1:"#65c445",bg2:"#1f4f14",kind:"weapon",glyph:'<path d="M7 17h10a3.5 3.5 0 0 0 .5-6.9A4.8 4.8 0 0 0 8.2 9 3.6 3.6 0 0 0 7 17Z" fill="rgba(255,255,255,0.22)"/><circle cx="10.5" cy="13" r="1" fill="#fff" stroke="none"/><circle cx="13.5" cy="13" r="1" fill="#fff" stroke="none"/>'},lionRoar:{bg1:"#e8b941",bg2:"#6b450c",kind:"weapon",glyph:'<circle cx="9" cy="12" r="4" fill="rgba(255,255,255,0.24)"/><path d="M15 8.5c2 2 2 5 0 7M18 6c3 3.5 3 8.5 0 12"/>'},fistGale:{bg1:"#f09446",bg2:"#6e320c",kind:"weapon",glyph:'<rect x="4" y="8" width="9" height="8" rx="3" fill="rgba(255,255,255,0.24)"/><path d="M14 9h6M14 12h7M14 15h5"/>'},afterimage:{bg1:"#9b74e8",bg2:"#371d6e",kind:"weapon",glyph:'<circle cx="8" cy="8" r="2.2" opacity="0.55"/><path d="M5 18c0-3 2-5 4-5" opacity="0.55"/><circle cx="14" cy="8" r="2.4" fill="rgba(255,255,255,0.3)"/><path d="M10 19c0-3.5 2.5-5.5 5-5.5s4 2 4 5.5"/>'},innerPower:{bg1:"#d95773",bg2:"#5c172b",kind:"passive",glyph:'<circle cx="12" cy="12" r="4" fill="#fff"/><circle cx="12" cy="12" r="8" stroke-dasharray="4 3"/>'},lightStep:{bg1:"#42c4b4",bg2:"#104a46",kind:"passive",glyph:'<path d="M19 5C12 6 7 11 5 19c5-2 10-5 14-14Z" fill="rgba(255,255,255,0.26)"/><path d="M5 19l8-8"/>'},ironShirt:{bg1:"#7d98bd",bg2:"#24354f",kind:"passive",glyph:'<path d="M12 4l7 3v5c0 4.5-3 7.2-7 8.5C8 19.2 5 16.5 5 12V7l7-3Z" fill="rgba(255,255,255,0.22)"/><path d="M12 7v10"/>'},meditation:{bg1:"#3ec77e",bg2:"#0f4d2e",kind:"passive",glyph:'<circle cx="12" cy="7" r="2.2" fill="#fff"/><path d="M6 18c2-2 4-3 6-3s4 1 6 3M8 14c1-2 2.5-3 4-3s3 1 4 3"/>'},absorb:{bg1:"#8e63e8",bg2:"#33196b",kind:"passive",glyph:'<path d="M12 12m-7 0a7 7 0 1 0 14 0a5 5 0 1 0-10 0a3 3 0 1 0 6 0"/>'},swiftBlade:{bg1:"#4fa8f0",bg2:"#153d6e",kind:"passive",glyph:'<path d="M5 18L17 6M7 10L15 18M4 7h5M15 17h5"/>'},heavyBlade:{bg1:"#de8c3e",bg2:"#63340c",kind:"passive",glyph:'<path d="M12 4v16M5 12h14M8 7l4-3 4 3M8 17l4 3 4-3"/>'},chain:{bg1:"#e6ae3c",bg2:"#63430c",kind:"passive",glyph:'<path d="M4 12h16M13 6l6 6-6 6M9 7l5 5-5 5"/>'},longevity:{bg1:"#38bd80",bg2:"#0e4a31",kind:"passive",glyph:'<path d="M8 5h8M8 19h8M9 5c0 4 3 5 3 7s-3 3-3 7M15 5c0 4-3 5-3 7s3 3 3 7"/>'},fate:{bg1:"#b882f0",bg2:"#461e73",kind:"passive",glyph:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3Z" fill="rgba(255,255,255,0.28)"/>'},plum24:{bg1:"#ff6fa5",bg2:"#7a1743",kind:"evolution",glyph:'<circle cx="12" cy="12" r="7.5" stroke-dasharray="4 2"/><path d="M5 19L19 5M5 5l14 14"/><circle cx="12" cy="12" r="2.8" fill="#fff"/>'},dharma18:{bg1:"#ffc642",bg2:"#7a3f06",kind:"evolution",glyph:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><path d="M6 18L18 6"/>'},drunk8:{bg1:"#ff8a33",bg2:"#6b2508",kind:"evolution",glyph:'<path d="M12 4c3 3 5 6 5 9a5 5 0 0 1-10 0c0-3 2-6 5-9Z" fill="rgba(255,255,255,0.28)"/><circle cx="12" cy="14" r="2.2" fill="#ffe880" stroke="none"/>'},taijiComet:{bg1:"#69a6ff",bg2:"#1a366b",kind:"evolution",glyph:'<circle cx="12" cy="12" r="5"/><path d="M12 7a2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 0 0 5"/><path d="M12 2v3M21 12h-3M12 22v-3M3 12h3M18.5 5.5l-2 2M5.5 18.5l2-2"/>'},thousandNeedles:{bg1:"#d99eff",bg2:"#551e85",kind:"evolution",glyph:'<path d="M12 19L5 6M12 19L9 4M12 19l3-15M12 19l7-13M12 19l8-7M12 19L4 12"/>'},bigDipperArray:{bg1:"#3ae3d2",bg2:"#0b4f4d",kind:"evolution",glyph:'<path d="M4 10l4-2 4 2 3 4 4-1 1 4-4 1-1-4"/><circle cx="4" cy="10" r="1.2" fill="#fff" stroke="none"/><circle cx="8" cy="8" r="1.2" fill="#fff" stroke="none"/><circle cx="12" cy="10" r="1.2" fill="#fff" stroke="none"/><circle cx="15" cy="14" r="1.2" fill="#fff" stroke="none"/><circle cx="19" cy="13" r="1.2" fill="#fff" stroke="none"/><circle cx="20" cy="17" r="1.2" fill="#fff" stroke="none"/>'},greatTyphoon:{bg1:"#42f0be",bg2:"#0d5945",kind:"evolution",glyph:'<path d="M12 4c5 0 8 3 8 7s-4 7-9 7c-4 0-7-2.5-7-6 0-3 2.5-5 6-5 2.5 0 4.5 1.5 4.5 3.5"/>'},nineSunsPierce:{bg1:"#ff7e38",bg2:"#731e08",kind:"evolution",glyph:'<circle cx="12" cy="12" r="4.5" fill="#fff"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>'},sevenInjuriesShatter:{bg1:"#ff3b3b",bg2:"#5e0a0e",kind:"evolution",glyph:'<path d="M12 3l2 5 5-2-2 5 5 2-5 2 2 5-5-2-2 5-2-5-5 2 2-5-5-2 5-2-2-5 5 2 2-5Z" fill="rgba(255,255,255,0.24)"/>'},thunderDragon:{bg1:"#5cd8ff",bg2:"#0e4975",kind:"evolution",glyph:'<path d="M4 16l5-6 3 3 7-8-2 7 3 2-7 6-2-4-7 0Z" fill="rgba(255,255,255,0.26)"/>'},thousandDaggers:{bg1:"#a8ccf5",bg2:"#244573",kind:"evolution",glyph:'<path d="M12 19L5 5M12 19L12 3M12 19l7-14M12 19l9-8M12 19L3 11"/>'},thunderPalm:{bg1:"#4db8ff",bg2:"#113f73",kind:"evolution",glyph:'<circle cx="12" cy="12" r="7.5" fill="rgba(255,255,255,0.16)"/><path d="M13 5l-4 7h4l-2 7 5-8h-4l1-6Z" fill="#fff"/>'},diamondBody:{bg1:"#ffda59",bg2:"#754b08",kind:"evolution",glyph:'<path d="M12 3l8 6-8 12L4 9l8-6Z" fill="rgba(255,255,255,0.28)"/><path d="M4 9h16M12 3v18"/>'},flyingSwordTenK:{bg1:"#54e8ff",bg2:"#114d6e",kind:"evolution",glyph:'<circle cx="12" cy="12" r="5"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.5 3.5M15.5 15.5L19 19"/>'},nineHeavenThunder:{bg1:"#ffe647",bg2:"#6e5008",kind:"evolution",glyph:'<path d="M9 3L5 12h4l-2 9M17 4l-4 8h4l-2 8"/>'},karmaFire:{bg1:"#ff4921",bg2:"#691206",kind:"evolution",glyph:'<path d="M12 3c4 4 7 7 7 11a7 7 0 0 1-14 0c0-4 3-7 7-11Z" fill="rgba(255,255,255,0.22)"/><path d="M12 9c2 2 3 4 3 6a3 3 0 0 1-6 0c0-2 1-4 3-6Z" fill="#fff"/>'},skyNet:{bg1:"#a6c0e8",bg2:"#233859",kind:"evolution",glyph:'<path d="M4 4l16 16M20 4L4 20M12 3v18M3 12h18"/><circle cx="12" cy="12" r="6" fill="none"/>'},glacierPalm:{bg1:"#70eeff",bg2:"#0f4c6e",kind:"evolution",glyph:'<path d="M12 3l3 6 6-1-4 5 3 6-6-2-2 4-2-4-6 2 3-6-4-5 6 1 3-6Z" fill="rgba(255,255,255,0.26)"/>'},miasmaCloud:{bg1:"#4fd936",bg2:"#174f0e",kind:"evolution",glyph:'<circle cx="9" cy="13" r="4.5" fill="rgba(255,255,255,0.24)"/><circle cx="15" cy="12" r="5" fill="rgba(255,255,255,0.24)"/><circle cx="12" cy="8.5" r="4" fill="rgba(255,255,255,0.28)"/><path d="M9 17v3M15 17v2"/>'},heavenDragonRoar:{bg1:"#ffe059",bg2:"#704908",kind:"evolution",glyph:'<circle cx="12" cy="12" r="8.5" stroke-dasharray="5 2"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="2" fill="#fff"/>'},hundredStepFist:{bg1:"#ff8526",bg2:"#6e2806",kind:"evolution",glyph:'<path d="M3 7h15l-3-3M3 12h18l-3-3M3 17h15l-3 3"/>'},splitShadow:{bg1:"#c48cff",bg2:"#421975",kind:"evolution",glyph:'<path d="M12 3v18M4 12h16M6 6l12 12M18 6L6 18"/><circle cx="12" cy="12" r="3" fill="#fff"/>'},petalStorm:{bg1:"#ff6ba8",bg2:"#6b0f37",kind:"ultimate",glyph:'<path d="M4 18c5-2 11-8 16-14"/><circle cx="8" cy="7" r="2.2" fill="#fff" stroke="none"/><circle cx="17" cy="15" r="2.2" fill="#fff" stroke="none"/><circle cx="14" cy="7" r="1.6" fill="#ffd6e8" stroke="none"/><circle cx="7" cy="14" r="1.6" fill="#ffd6e8" stroke="none"/>'},goldenPalm:{bg1:"#ffcc33",bg2:"#6e3a06",kind:"ultimate",glyph:'<path d="M8 12V6M11 11V4.5M14 11V5.5M17 13V8M6 12c0 5 3 8 6.5 8s6-3 6-7.5" fill="rgba(255,255,255,0.28)"/><circle cx="12" cy="15" r="2" fill="#fff" stroke="none"/>'},dragonRoarPalm:{bg1:"#ff962e",bg2:"#5e2908",kind:"ultimate",glyph:'<path d="M4 16c3-6 7-8 12-8l4-3-1 6c-3 4-8 6-15 5Z" fill="rgba(255,255,255,0.28)"/><path d="M6 19h12"/>'},wujiVortex:{bg1:"#8abfff",bg2:"#162d5e",kind:"ultimate",glyph:'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5c4.5 2 4.5 6.5 0 8.5s-4.5 6.5 0 8.5"/><circle cx="12" cy="8" r="1.5" fill="#fff" stroke="none"/><circle cx="12" cy="16" r="1.5" fill="#fff" stroke="none"/>'},buddhaRadiance:{bg1:"#e0b5ff",bg2:"#4d1b78",kind:"ultimate",glyph:'<circle cx="12" cy="12" r="4" fill="#fff"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>'},myriadSwords:{bg1:"#35ebda",bg2:"#094a48",kind:"ultimate",glyph:'<path d="M6 4v12M10 3v15M14 3v15M18 4v12M4 15l8 5 8-5"/>'},windThunderRing:{bg1:"#52f5c4",bg2:"#0c4f3e",kind:"ultimate",glyph:'<circle cx="12" cy="12" r="8"/><path d="M13 6l-4 6h4l-2 6"/>'},settingSunBeam:{bg1:"#ff6e30",bg2:"#6b1606",kind:"ultimate",glyph:'<circle cx="12" cy="8" r="4.5" fill="rgba(255,255,255,0.28)"/><path d="M4 16h16M7 19h10M12 12v8"/>'},bloodFrenzy:{bg1:"#ff2e2e",bg2:"#54060a",kind:"ultimate",glyph:'<path d="M12 3c2 4 6 5 6 10a6 6 0 0 1-12 0c0-3 2-6 3-8 0 2 1.5 3 2.5 2C11.5 5 11.5 4 12 3Z" fill="rgba(255,255,255,0.3)"/>'},eightDragonFlash:{bg1:"#6ee0ff",bg2:"#0d446e",kind:"ultimate",glyph:'<path d="M4 6l8 3-5 4 10 2-6 5 9-1M16 4l4 4"/>'}},Qn={bg1:"#6e8cff",bg2:"#1f2d59",kind:"weapon",glyph:'<path d="M12 4l2.4 5.6L20 12l-5.6 2.4L12 20l-2.4-5.6L4 12l5.6-2.4L12 4Z" fill="rgba(255,255,255,0.26)"/>'};function Zn(i,e=24){const t=Yn[i]??Qn,a=`sg_${i.replace(/[^a-zA-Z0-9]/g,"")}_${e}`,r=t.kind==="evolution"||t.kind==="ultimate",o=t.kind==="ultimate"?"#ff8578":t.kind==="evolution"?"#ffd978":"rgba(255,255,255,0.28)";return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="${a}" cx="32%" cy="24%" r="82%">
        <stop offset="0%" stop-color="${t.bg1}"/>
        <stop offset="100%" stop-color="${t.bg2}"/>
      </radialGradient>
    </defs>
    <rect x="0.8" y="0.8" width="22.4" height="22.4" rx="6.2" fill="url(#${a})" stroke="${o}" stroke-width="${r?1.5:1}"/>
    <g stroke="#ffffff" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
      ${t.glyph}
    </g>
  </svg>`}function ue(i,e=24){const t=ti(i),a=t?`<img class="u1-skill-icon-img" data-skill-icon-src="${n(t)}" alt="" decoding="async" />`:"";return`
    <span class="u1-skill-icon-slot" data-skill-icon-id="${n(i)}" style="width:${e}px;height:${e}px">
      <span class="u1-skill-icon-svg">${Zn(i,e)}</span>
      ${a}
    </span>
  `}function Xn(i,e){let t=i.querySelector("img.u1-skill-icon-img");t||(t=document.createElement("img"),t.className="u1-skill-icon-img",t.alt="",t.decoding="async",i.appendChild(t)),t.dataset.boundSrc!==e&&(t.dataset.boundSrc=e,t.onload=()=>{t.classList.add("loaded"),i.classList.add("has-real-icon")},t.onerror=()=>{t.remove(),i.classList.remove("has-real-icon")},t.src=e)}function Xe(i){const e=()=>{if(!i.isConnected)return;i.querySelectorAll("[data-skill-icon-id]").forEach(a=>{const r=a.dataset.skillIconId;if(!r)return;const o=ti(r);o&&Xn(a,o)})};e(),pt(e)}const bs="gupa_codex_reveal_all_v1";let bt=null,Ea=null;function Kt(){return bt}async function zi(){return bt||(Ea||(Ea=fetch("./data/manual.json",{cache:"no-store"}).then(i=>i.ok?i.json():{}).then(i=>(bt=i&&typeof i=="object"?i:{},bt)).catch(()=>(bt={},{}))),Ea)}function Pi(){try{return window.localStorage.getItem(bs)==="1"}catch{return!1}}function Jn(i){try{window.localStorage.setItem(bs,i?"1":"0")}catch{}}function eo(i){if(!i?.base)return[];const e=i.base,t=Array.isArray(i.levels)?i.levels:[],a=u=>{const p=e[u];if(typeof p!="number"||!Number.isFinite(p))return{v1:null,vMax:null};let g=p;for(let h=1;h<t.length;h+=1){const f=t[h]?.[u];typeof f=="number"&&Number.isFinite(f)&&(g+=f)}return{v1:p,vMax:g}},r=[],o=a("damage");o.v1!==null&&o.vMax!==null&&r.push({label:"기본 피해",lv1:String(Math.round(o.v1*10)/10),lvMax:String(Math.round(o.vMax*10)/10)});const s=a("cooldown");s.v1!==null&&s.vMax!==null&&s.v1>0&&r.push({label:"재사용",lv1:`${s.v1.toFixed(2)}초`,lvMax:`${Math.max(.15,s.vMax).toFixed(2)}초`});const d=a("range").v1!==null?a("range"):a("radius");d.v1!==null&&d.vMax!==null&&r.push({label:"범위",lv1:`${d.v1.toFixed(1)}m`,lvMax:`${d.vMax.toFixed(1)}m`});const c=a("count");if(c.v1!==null&&c.vMax!==null&&r.push({label:"투사체",lv1:`${Math.round(c.v1)}발`,lvMax:`${Math.round(c.vMax)}발`}),Array.isArray(i.onHit)&&i.onHit.length>0){const u=String(i.onHit[0]?.status??""),p={bleed:"출혈 중첩",burn:"화상",slow:"감속",freeze:"빙결",poison:"중독",stun:"기절",vuln:"약화",knockback:"밀쳐내기"};u&&r.push({label:"특수 효과",lv1:p[u]??u,lvMax:p[u]??u})}return r}function xt(i,e,t,a=34){if(!!ti(i))return ue(i,a);const o=(e||"무").slice(0,1);return`
    <span
      class="u1-manual-sect-crest-ico"
      style="width:${a}px;height:${a}px;--crest-color:${n(t)}"
      aria-hidden="true"
    >${n(o)}</span>
  `}function xs(i,e){const t=[],a=o=>{o&&!t.includes(o)&&t.push(o)};i.sectSkill&&a(i.sectSkill);const r=`${i.id}_`;for(const[o,s]of Object.entries(e.skills)){const d=s;if(o===i.startSkill||o===i.ultimate)continue;(o.startsWith(r)||(d.owner===i.id||d.sect===i.id)&&(d.kind==="sect"||d.kind==="weapon"))&&d.kind!=="evolution"&&a(o)}return t}function to(i,e){const t=[];i.startSkill&&t.push(i.startSkill);for(const a of xs(i,e))if(t.includes(a)||t.push(a),t.length>=4)break;return t.length<4&&i.ultimate&&!t.includes(i.ultimate)&&t.push(i.ultimate),t.slice(0,4)}function ao(i){const{save:e,data:t,manual:a,subTab:r,selectedSectId:o,revealAll:s}=i,d=new Set(i.equippedSkillIds??[]),u=`
    <div class="u1-manual-top-bar">
      <div class="u1-manual-sub-tabs" role="tablist">${[["sects","문파 10종"],["shared","공용·심법·오의"],["enemies","적·보스"]].map(([p,g])=>`
        <button type="button" class="u1-codex-pill ${r===p?"active":""}" data-manual-sub="${p}">
          ${n(g)}
        </button>
      `).join("")}</div>
      <label class="u1-manual-reveal-toggle">
        <input type="checkbox" data-action="toggle-reveal-all" ${s?"checked":""} />
        <span>모두 보기</span>
      </label>
    </div>
  `;return r==="sects"?u+io(e,t,a,o,s,d):r==="shared"?u+so(e,t,a,s,d):u+no(e,t,a,s)}function Wt(i,e,t,a,r,o,s,d=""){const c=r.skills[i],u=c?.name||Ze[i]||i,p=o.skillFlavors?.[i]||c?.desc||"",g=c?.desc||"",h=eo(c),f=s.has(i),x=c?.maxLevel??1,v=h.length>0?`
        <div class="u1-manual-stat-tbl">
          <div class="u1-manual-stat-hdr">
            <span>항목</span>
            <span>1성</span>
            <span>${x>1?`${x}성`:"최고"}</span>
          </div>
          ${h.map(A=>`
                <div class="u1-manual-stat-row">
                  <span>${n(A.label)}</span>
                  <span class="u1-tabular-num">${n(A.lv1)}</span>
                  <strong class="u1-tabular-num">${n(A.lvMax)}</strong>
                </div>
              `).join("")}
        </div>
      `:"",k=c?.branches,b=Array.isArray(k)&&k.length>0?`
        <div class="u1-manual-branches-box">
          <div class="u1-manual-branches-title">변초 갈래</div>
          ${k.map(A=>{const $=A.atLevel?`${A.atLevel}성`:"갈래",T=Array.isArray(A.options)?A.options:[];return`
                <div class="u1-manual-branch-tier">
                  <span class="u1-manual-branch-lv u1-tabular-num">${n($)}</span>
                  <div class="u1-manual-branch-opts">
                    ${T.map(q=>`
                          <div class="u1-manual-branch-opt">
                            <strong>${n(q.name??q.id??"")}</strong>
                            <span>${n(q.desc??"")}</span>
                          </div>
                        `).join("")}
                  </div>
                </div>
              `}).join("")}
        </div>
      `:"";return`
    <div class="u1-manual-skill-card ${f?"is-equipped":""}">
      <div class="u1-manual-skill-head">
        <div class="u1-manual-skill-ico">${xt(c?.icon||i,t,a,36)}</div>
        <div class="u1-manual-skill-title-col">
          <div class="u1-manual-skill-name-row">
            <span class="u1-manual-kind-badge">${n(e)}</span>
            <strong class="u1-manual-skill-name">${n(u)}</strong>
            ${f?'<span class="u1-manual-eq-pill">장착 중</span>':""}
          </div>
          <div class="u1-manual-power-line u1-tabular-num">본문 위력 150% · 타문 100%</div>
        </div>
      </div>
      ${p?`<p class="u1-manual-flavor">${n(p)}</p>`:""}
      ${g&&g!==p?`<p class="u1-manual-desc">${n(g)}</p>`:""}
      ${d}
      ${b}
      ${v}
    </div>
  `}function io(i,e,t,a,r,o){const s=gt(e.characters),d=Nt(),c=s.find(h=>h.id===a)??s[0],u=d||r||qe(i,c.id,c),p=s.map(h=>{const f=d||r||qe(i,h.id,h);return`
        <button
          type="button"
          class="u1-manual-sect-btn ${h.id===c.id?"active":""} ${f?"":"locked"}"
          style="--sect-c:${n(h.color)}"
          data-manual-sect="${n(h.id)}"
        >
          <span class="u1-manual-sect-av">${de(h.id,h.color,h.secondaryColor,"avatar",h.name,!f)}</span>
          <span class="u1-manual-sect-lbl">${n(h.sect)}</span>
        </button>
      `}).join("");let g="";if(u){const h=t.sects?.[c.id],f=Math.round(c.stats.maxHp??100),x=(c.stats.moveSpeed??3.2).toFixed(1),v=Math.round((c.stats.critChance??.1)*100),k=(c.stats.pickup??2).toFixed(1),b=Math.min(100,Math.round(f/160*100)),A=Math.min(100,Math.round((c.stats.moveSpeed??3.2)/4.2*100)),$=Math.min(100,Math.round(v/30*100)),q=`
      <div class="u1-manual-combo-grid" aria-label="연계 3타">
        ${(h?.combo3??["1타","2타","3타"]).slice(0,3).map((j,U)=>`
              <div class="u1-manual-combo-cell">
                <span class="u1-manual-combo-step u1-tabular-num">${U+1}타</span>
                <div class="u1-manual-combo-frame f${U+1}" style="--sect-c:${n(c.color)}" aria-hidden="true">
                  <span class="u1-combo-slash s${U+1}"></span>
                </div>
                <strong class="u1-manual-combo-name">${n(j)}</strong>
              </div>
            `).join("")}
      </div>
    `,S=Wt(c.startSkill,"시작 무공",c.sect,c.color,e,t,o,q),C=xs(c,e).map((j,U)=>Wt(j,U===0?"문파 고유 절기":`문파 절기 ${U}`,c.sect,c.color,e,t,o)).join(""),z=e.skills[c.startSkill],N=z?.evolve?.needs,O=z?.evolve?.into;let I="";if(N&&O){const j=e.skills[N],U=e.skills[O],H=`
        <div class="u1-manual-evo-formula">
          <span class="u1-evo-chip">${xt(z?.icon||c.startSkill,c.sect,c.color,22)} ${n(z?.name??c.startSkill)}</span>
          <em>+</em>
          <span class="u1-evo-chip">${xt(j?.icon||N,c.sect,c.color,22)} ${n(j?.name??N)}</span>
          <em>→</em>
          <strong class="u1-evo-chip res">${xt(U?.icon||O,c.sect,c.color,24)} ${n(U?.name??O)}</strong>
        </div>
      `;I=Wt(O,"오의 각성",c.sect,c.color,e,t,o,H)}const P=Wt(c.ultimate,"절초 · E 키",c.sect,c.color,e,t,o),D=h?.burst2Name||"파천경",G=h?.burst2Flavor||"멈춰 서서 기를 끝까지 모으면 문파 고유의 파천경이 터진다.",w=`
      <div class="u1-manual-skill-card pacheon">
        <div class="u1-manual-skill-head">
          <div class="u1-manual-skill-ico">${xt("qiBurst",c.sect,c.color,36)}</div>
          <div class="u1-manual-skill-title-col">
            <div class="u1-manual-skill-name-row">
              <span class="u1-manual-kind-badge pacheon">파천경 · 운기</span>
              <strong class="u1-manual-skill-name">${n(D)}</strong>
            </div>
            <div class="u1-manual-power-line">멈춰서 기 모으기 → 발경 → 파천경</div>
          </div>
        </div>
        <p class="u1-manual-flavor">${n(G)}</p>
      </div>
    `,M=`
      <div class="u1-manual-skill-card companion">
        <div class="u1-manual-skill-name-row">
          <span class="u1-manual-kind-badge">동행 출진 지원</span>
          <strong class="u1-manual-skill-name">${n(c.sect)} 동행 시</strong>
        </div>
        <p class="u1-manual-desc">${n(c.sect)}의 무공이 레벨업에 섞여 나오며(위력 100%), 3분마다 전장에 합류해 합격기를 펼칩니다.</p>
      </div>
    `;g=`
      <div class="u1-manual-sect-hero" style="--sect-c:${n(c.color)}">
        <div class="u1-manual-hero-top">
          <div class="u1-manual-hero-av">${de(c.id,c.color,c.secondaryColor,"avatar",c.name)}</div>
          <div style="min-width:0">
            <div class="u1-manual-hero-title">${n(c.sect)} · ${n(c.title??"")} ${n(c.name)}</div>
            <p class="u1-manual-hero-summary">${n(h?.summary||c.playstyle||"")}</p>
          </div>
        </div>

        ${h?.traits?.length?`<ul class="u1-manual-traits">${h.traits.map(j=>`<li>${n(j)}</li>`).join("")}</ul>`:""}

        <div class="u1-manual-char-stats">
          <div class="u1-manual-cbar-row"><span>체력</span><div class="u1-stat-bar-track"><div class="u1-stat-bar-fill u1-bar-glow" style="width:${b}%;background:${n(c.color)}"></div></div><strong class="u1-tabular-num">${f}</strong></div>
          <div class="u1-manual-cbar-row"><span>이동</span><div class="u1-stat-bar-track"><div class="u1-stat-bar-fill u1-bar-glow" style="width:${A}%;background:${n(c.color)}"></div></div><strong class="u1-tabular-num">${x}m/초</strong></div>
          <div class="u1-manual-cbar-row"><span>치명타</span><div class="u1-stat-bar-track"><div class="u1-stat-bar-fill u1-bar-glow" style="width:${$}%;background:${n(c.color)}"></div></div><strong class="u1-tabular-num">${v}%</strong></div>
          <div class="u1-manual-cbar-row"><span>흡수</span><div class="u1-stat-bar-track"><div class="u1-stat-bar-fill u1-bar-glow" style="width:${Math.min(100,Math.round(Number(k)/3*100))}%;background:${n(c.color)}"></div></div><strong class="u1-tabular-num">${k}m</strong></div>
        </div>
      </div>

      <div class="u1-manual-skill-stack">
        ${S}
        ${C}
        ${I}
        ${P}
        ${w}
        ${M}
      </div>
    `}else{const h=t.unlockTexts?.[c.id]||(c.unlock.type==="clearStage"&&c.unlock.stage?`${c.unlock.stage} 돌파 시 해금`:"잠겨 있는 문파입니다.");g=`
      <div class="u1-manual-locked-pane">
        <div class="u1-manual-locked-portrait">${de(c.id,c.color,c.secondaryColor,"avatar",c.name,!0)}</div>
        <div class="u1-manual-locked-title">${L("lock",15)} <span>${n(c.sect)} · ${n(c.name)}</span></div>
        <p class="u1-manual-locked-hint">${n(h)}</p>
      </div>
    `}return`
    <div class="u1-manual-sects-layout">
      <div class="u1-manual-sect-rail" role="tablist" aria-label="문파 10종">${p}</div>
      <div class="u1-manual-sect-pane">${g}</div>
    </div>
  `}function so(i,e,t,a,r){const o=new Set(i.discoveredSkills??[]),s=new Set(i.discoveredEvolutions??[]),d=Object.entries(e.skills).filter(([,g])=>{const h=g;return h.kind==="weapon"&&!h.owner&&!h.sect}),c=Object.entries(e.skills).filter(([,g])=>g.kind==="passive"),u=Object.entries(e.skills).filter(([,g])=>g.kind==="weapon"&&g.evolve?.needs&&g.evolve?.into).map(([g,h])=>{const f=h.evolve.needs,x=h.evolve.into,v=e.skills[f],k=e.skills[x],b=a||s.has(x)||o.has(x);return`
        <div class="u1-manual-evo-row ${b?"seen":"unseen"}">
          <span class="u1-manual-evo-cell">${ue(h.icon||g,22)}<span>${n(h.name)}</span></span>
          <em class="u1-manual-evo-op">+</em>
          <span class="u1-manual-evo-cell">${ue(v?.icon||f,22)}<span>${n(v?.name??f)}</span></span>
          <em class="u1-manual-evo-op">→</em>
          <strong class="u1-manual-evo-cell res">${b?`${ue(k?.icon||x,24)}<span>${n(k?.name??x)}</span>`:"<span>???</span>"}</strong>
        </div>
      `}).join(""),p=(g,h)=>`
    <div class="u1-section-label">${n(h)} (${g.length})</div>
    <div class="u1-manual-shared-grid">
      ${g.map(([f,x])=>{const v=a||o.has(f)||r.has(f),k=r.has(f);return`
            <div class="u1-manual-shared-card ${v?"":"unseen"} ${k?"is-equipped":""}">
              <div class="u1-manual-shared-head">
                <div class="u1-equip-icon">${v?ue(x.icon||f,26):L("lock",14)}</div>
                <div style="min-width:0">
                  <div class="u1-equip-name">${n(v?x.name:"???")}</div>
                  <div class="u1-equip-meta">${n(v?t.skillFlavors?.[f]||x.desc||"":t.unlockTexts?.[f]||"전투에서 획득 시 공개")}</div>
                </div>
              </div>
            </div>
          `}).join("")}
    </div>
  `;return`
    ${p(d,"공용 무공")}
    ${p(c,"심법")}
    <div class="u1-section-label">오의 조합표</div>
    <div class="u1-manual-evo-table">${u}</div>
  `}function no(i,e,t,a){const r=new Set(i.discoveredEnemies??[]);return`<div class="u1-manual-enemies-list">${fs(e.stages).map(d=>{const u=ca(d.id,e.stages,e.enemies).map(p=>{const g=e.enemies[p.enemyId],h=a||r.has(p.enemyId),f=Math.floor(p.atSec/60),x=String(p.atSec%60).padStart(2,"0"),v=t.uniquePatterns?.[p.enemyId],k=[];if(v&&k.push(v),Array.isArray(g?.patterns))for(const b of g.patterns){const A=typeof b?.type=="string"?b.type:"",$=A?t.patterns?.[A]:void 0;$&&!k.some(T=>T.name===$.name)&&k.push($)}return k.length===0&&t.patterns?.lineCharge&&k.push(t.patterns.lineCharge),`
            <div class="u1-manual-boss-card ${p.kind==="boss"?"is-boss":""} ${h?"":"unseen"}">
              <div class="u1-manual-boss-head">
                <em class="u1-sched-time u1-tabular-num">${f}:${x}</em>
                <span class="u1-manual-boss-role">${p.kind==="boss"?"마두":"소두목"}</span>
                <strong class="u1-manual-boss-name">${n(h?p.name:"???")}</strong>
                ${h&&g?`<span class="u1-manual-boss-hp u1-tabular-num">체력 ${F(g.hp)}</span>`:""}
              </div>
              ${h?`<div class="u1-manual-pat-list">
                      ${k.slice(0,3).map(b=>`
                            <div class="u1-manual-pat-row">
                              <strong>${n(b.name)}</strong>
                              <span>${n(b.dodge)}</span>
                            </div>
                          `).join("")}
                    </div>`:'<div class="u1-manual-pat-locked">전투에서 조우하면 패턴과 회피법이 기록됩니다.</div>'}
            </div>
          `}).join("");return`
        <div class="u1-manual-ch-block">
          <div class="u1-manual-ch-head">${d.order}장 · ${n(d.name)}</div>
          ${u}
        </div>
      `}).join("")}</div>`}function Ca(i,e){return typeof i!="number"||!Number.isFinite(i)?e:i>1&&i<4?Math.round((i-1)*100):i>0&&i<=1?Math.round(i*100):i>=4?Math.round(i):e}function vs(i){const e=i??{},t=e.companion&&typeof e.companion=="object"?e.companion:null,a=(e.soloBonus&&typeof e.soloBonus=="object"?e.soloBonus:null)??(e.solo&&typeof e.solo=="object"?e.solo:null)??(t?.soloBonus&&typeof t.soloBonus=="object"?t.soloBonus:null),r=a?.silverPct??a?.goldBonus??a?.silverBonus??a?.greedBonus??a?.goldMult??a?.silverMult,o=a?.xpPct??a?.xpBonus??a?.growthBonus??a?.xpMult??a?.growthMult,s=a?.ultPct??a?.ultChargeBonus??a?.ultBonus??a?.ultChargeMult??a?.ultGaugeMult??a?.ultMult,d=typeof t?.intervalSec=="number"&&t.intervalSec>0?t.intervalSec:180,c=typeof t?.skillScale=="number"&&t.skillScale>0?t.skillScale:.6;return{silverPct:Ca(r,25),xpPct:Ca(o,10),ultPct:Ca(s,15),intervalMin:Math.max(1,Math.round(d/60)),skillScalePct:Math.round(c*100)}}const oo={huashan:"처치 시 60% 위력 매화 꽃잎 폭발 연쇄",shaolin:"주기적으로 피격 1회 방어와 60% 충격파",gaibang:"은자와 회복 만두 획득량 +12%",wudang:"주기적 60% 태극 감속과 투사체 반사 장판",emei:"65처치마다 60% 체력 회복과 보호막",zhongnan:"진영·합격 중 60% 피해와 방어 강화",qingcheng:"주기적으로 적을 모으는 60% 회오리 장판",diancang:"연속 적중 시 60% 약점 피해 누적",kongtong:"잃은 체력 비례 60% 공격력·공격 속도 상승",kunlun:"경공 경로에 60% 빙결·뇌전 장판 생성"};function ys(i,e){const t=i.id??"",a=i.sectSkill,r=e.skills[a],o=r?.name||Ze[a]||a,s=typeof i.companionDesc=="string"&&i.companionDesc.trim()||oo[t]||r?.desc||"문파 절기를 60% 위력으로 함께 시전한다";return{skillName:o,desc:s}}function ro(i,e,t,a,r,o,s){const d=gt(t.characters),c=d.find(D=>D.id===a)??d[0],u=Nt(),p=vs(t.meta),g=d.filter(D=>D.id!==c.id),h=g.filter(D=>u||qe(e,D.id,D)),f=Math.max(0,g.length-h.length),x=r&&h.some(D=>D.id===r)?h.find(D=>D.id===r)??null:null,v=x?x.color:"#f5b95b",k=ut(v,.36),b=yt(v),A=de(c.id,c.color,c.secondaryColor,"avatar",c.name),$=x?de(x.id,x.color,x.secondaryColor,"avatar",x.name):`<div class="u1-comp-solo-emblem" aria-hidden="true">${L("ultimate",26)}</div>`,T=D=>{const G=to(D,t);return`
      <div class="u1-comp-preview-row" aria-label="${n(D.sect)} 무공 미리보기">
        ${G.map(w=>{const M=t.skills[w],j=M?.name||Ze[w]||w;return`
              <div class="u1-comp-prev-chip" title="${n(j)}">
                <div class="u1-comp-prev-ico">${xt(M?.icon||w,D.sect,D.color,30)}</div>
                <span class="u1-comp-prev-name">${n(j)}</span>
              </div>
            `}).join("")}
      </div>
    `};let q=o("ui.companion.noneName"),S="본문의 무공만 나온다 — 전부 위력 150%",y=`
    <div class="u1-comp-rule-pill solo">본문의 무공만 나온다 — 전부 위력 150%</div>
    ${T(c)}
  `;const C="ui.companion.soloDesc",z=o(C);let N=z&&z!==C?z:"홀로 산문을 지키면 본문 무공만 이어져 모든 무공이 위력 150%로 발휘된다.";if(x){const D=t.skills[x.ultimate]?.name||Ze[x.ultimate]||"합격기";q=`${x.sect} ${x.name}`,S=`${x.title??""} · 절초 ${D}`,y=`
      <div class="u1-comp-rule-pill ally">이 문파의 무공이 섞여 나온다(위력 100%) · ${p.intervalMin}분마다 합격기</div>
      ${T(x)}
    `;const G="ui.companion.modeDesc",w=o(G);N=w&&w!==G?w:`${x.sect}의 무공이 섞여 나오며(위력 100%) ${p.intervalMin}분마다 합격기가 펼쳐진다.`}const O=x===null,I=[`
      <button
        type="button"
        class="u1-comp-tile u1-comp-tile-solo ${O?"active":""}"
        style="--tile-color:#f5b95b"
        data-companion-id=""
        aria-pressed="${O}"
      >
        <div class="u1-comp-tile-avatar solo">${L("ultimate",20)}</div>
        <div class="u1-comp-tile-sect">${n(o("ui.companion.noneName"))}</div>
        <div class="u1-comp-tile-solo-stats">본문 무공만 등장</div>
        <div class="u1-comp-tile-joint solo">전부 위력 150%</div>
      </button>
    `,...h.map(D=>{const G=x?.id===D.id,w=ys(D,t);return`
        <button
          type="button"
          class="u1-comp-tile ${G?"active":""}"
          style="--tile-color:${n(D.color)}"
          data-companion-id="${n(D.id)}"
          aria-pressed="${G}"
        >
          <div class="u1-comp-tile-avatar">
            ${de(D.id,D.color,D.secondaryColor,"avatar",D.name)}
          </div>
          <div class="u1-comp-tile-sect">${n(D.sect)} ${n(D.name)}</div>
          <div class="u1-comp-tile-skill">무공 혼합 · ${n(w.skillName)}</div>
          <div class="u1-comp-tile-joint">100% · ${p.intervalMin}분 합격기</div>
        </button>
      `})].join(""),P=f>0?`<div class="u1-comp-lock-hint">${L("lock",12)} <span>미해금 ${f}문파 · ${n(o("ui.companion.unlockHint"))}</span></div>`:"";i.innerHTML=`
    <div
      class="u1-screen u1-modern-bg u1-companion-screen"
      style="--sect-color:${n(v)};--sect-glow:${k};--sect-contrast:${b}"
    >
      <header class="u1-topbar">
        <button type="button" class="u1-icon-circle-btn" data-action="back" aria-label="${n(o("ui.common.back"))}">
          ${L("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${n(o("ui.companion.heading"))}</div>
          <div class="u1-topbar-sub">${n(o("ui.companion.sub"))}</div>
        </div>
        <span class="u1-silver-chip" style="color:${n(c.color)}">${n(c.name)}</span>
      </header>

      <div class="u1-comp-body">
        <section class="u1-comp-pair-card ${x?"has-ally":"solo"}">
          <div class="u1-comp-pair-visual">
            <div class="u1-comp-pair-slot">
              <div class="u1-comp-big-avatar" style="--ring-color:${n(c.color)}">${A}</div>
              <span class="u1-comp-slot-label">${n(c.sect)} ${n(c.name)}</span>
            </div>

            <div class="u1-comp-pair-link" aria-hidden="true">
              <span class="u1-comp-link-line"></span>
              <span class="u1-comp-link-mark">${x?"동행":"독행"}</span>
              <span class="u1-comp-link-line"></span>
            </div>

            <div class="u1-comp-pair-slot">
              <div class="u1-comp-big-avatar ${x?"":"solo-crest"}" style="--ring-color:${n(v)}">${$}</div>
              <span class="u1-comp-slot-label">${n(x?`${x.sect} ${x.name}`:o("ui.companion.noneName"))}</span>
            </div>
          </div>

          <div class="u1-comp-detail">
            <div class="u1-comp-detail-head">
              <div class="u1-comp-detail-title">${n(q)}</div>
              <div class="u1-comp-detail-sub">${n(S)}</div>
            </div>
            ${y}
            <p class="u1-comp-detail-desc">${n(N)}</p>
          </div>
        </section>

        <div class="u1-section-label" style="margin:6px 4px 2px">
          ${n(o("ui.companion.listLabel"))} (독행 + ${h.length}/${g.length})
        </div>

        <div class="u1-comp-strip" role="radiogroup" aria-label="${n(o("ui.companion.listLabel"))}">
          ${I}
        </div>

        ${P}
      </div>

      <footer class="u1-char-cta-bar u1-comp-cta-bar">
        <button type="button" class="u1-btn u1-btn-glass u1-char-stage-btn" data-action="stage-pick">
          <span class="u1-char-stage-label">${n(Oe(e.selectedStageId).replace(/^\d+장\s*/,""))}</span>
          <span class="u1-char-stage-sub">${n(o(`ui.stageSelect.diff.${e.selectedDifficultyId}`))} · 변경</span>
        </button>
        <button type="button" class="u1-btn u1-btn-cta u1-grow" data-action="start">
          ${L("play",18)}
          <span>${n(o("ui.companion.startRun"))}</span>
        </button>
      </footer>
    </div>
  `,ze(i),Xe(i),i.querySelector('[data-action="back"]')?.addEventListener("click",s.onBack),i.querySelector('[data-action="stage-pick"]')?.addEventListener("click",s.onPickStage),i.querySelector('[data-action="start"]')?.addEventListener("click",()=>{s.onStartRun(x?.id??null)}),i.querySelectorAll("[data-companion-id]").forEach(D=>{D.addEventListener("click",()=>{const G=D.dataset.companionId??"";s.onSelectCompanion(G.length>0?G:null)})})}function lo(i,e){const t=i.closest("#app");if(!t)return{destroy(){}};t.querySelector(".u1-desktop-frame")?.remove();const a=document.createElement("div");a.className="u1-desktop-frame",a.setAttribute("aria-hidden","true"),a.innerHTML=`
    <div class="u1-desktop-blur-bg" data-ref="blurBg"></div>
    <div class="u1-desktop-vignette"></div>

    <aside class="u1-desktop-side left">
      <div class="u1-desktop-brand">
        <div class="u1-desktop-seal">${n(e("ui.game.sealText"))}</div>
        <div class="u1-desktop-title">${n(e("ui.game.titleMain"))}</div>
        <div class="u1-desktop-sub">${n(e("ui.game.titleSub"))}</div>
      </div>

      <div class="u1-desktop-card">
        <div class="u1-desktop-card-title">${n(e("ui.desktop.menuKeysTitle"))}</div>
        <div class="u1-key-row"><kbd>↑↓←→</kbd><span>${n(e("ui.desktop.keyNav"))}</span></div>
        <div class="u1-key-row"><kbd>Enter</kbd><span>${n(e("ui.desktop.keyConfirm"))}</span></div>
        <div class="u1-key-row"><kbd>Esc</kbd><span>${n(e("ui.desktop.keyBack"))}</span></div>
        <div class="u1-key-row"><kbd>1 · 2 · 3</kbd><span>${n(e("ui.desktop.keyLevelUp"))}</span></div>
        <div class="u1-key-row"><kbd>R</kbd><span>${n(e("ui.desktop.keyReroll"))}</span></div>
      </div>
    </aside>

    <aside class="u1-desktop-side right">
      <div class="u1-desktop-card">
        <div class="u1-desktop-card-title">${n(e("ui.desktop.combatKeysTitle"))}</div>
        <div class="u1-key-row"><kbd>WASD</kbd><span>${n(e("ui.desktop.keyMove"))}</span></div>
        <div class="u1-key-row"><kbd>빠르게 끌기 · Space</kbd><span>${n(e("ui.controls.dash"))}</span></div>
        <div class="u1-key-row"><kbd>E</kbd><span>${n(e("ui.desktop.keyUltimate"))}</span></div>
        <div class="u1-key-row"><kbd>Esc / P</kbd><span>${n(e("ui.desktop.keyPause"))}</span></div>
        <div class="u1-key-row"><kbd>M</kbd><span>${n(e("ui.controls.mute"))}</span></div>
        <div class="u1-key-row"><kbd>정지</kbd><span>${n(e("ui.controls.qiChargeLabel"))}</span></div>
        <div class="u1-key-row"><kbd>회피 직후</kbd><span>${n(e("ui.controls.postDashLabel"))}</span></div>
      </div>

      <div class="u1-desktop-tip">
        <div class="u1-desktop-tip-k">${n(e("ui.desktop.tipTitle"))}</div>
        <div class="u1-desktop-tip-v">${n(e("ui.desktop.tipBody"))}</div>
      </div>
    </aside>
  `,t.insertBefore(a,t.firstChild);const r=a.querySelector('[data-ref="blurBg"]'),o=pt(()=>{if(!r||!r.isConnected)return;const s=Be("title")??Be("ch01_1");s&&(r.style.backgroundImage=`url("${s}")`,r.classList.add("has-art"))});return{destroy(){o(),a.remove()}}}const co={"ui.game.titleMain":"구파일방","ui.game.titleSub":"혈월의 밤","ui.game.tagline":"어둠이 가장 짙은 혈월 아래, 진짜 고수들의 밤이 시작된다.","ui.game.sealText":"혈월","ui.common.back":"뒤로","ui.common.close":"닫기","ui.common.confirm":"확인","ui.common.cancel":"취소","ui.common.max":"최고","ui.common.locked":"잠김","ui.common.silverUnit":"냥","ui.common.countUnit":"회","ui.common.secUnit":"초","ui.common.minUnit":"분","ui.common.levelPrefix":"레벨","ui.common.starSuffix":"성","ui.common.cleared":"수호 완료","ui.common.bestRecord":"최고 기록","ui.title.start":"시작","ui.title.training":"수련장","ui.title.settings":"설정","ui.title.records":"기록","ui.title.tabPlay":"출전","ui.title.unlockedSects":"해금 문파","ui.title.silverOwned":"보유 은자","ui.title.bestTime":"최고 생존","ui.title.canUpgrade":"강화 가능","ui.records.title":"강호 기록","ui.records.tabHistory":"전적","ui.records.tabCodex":"도감","ui.records.tabAchieve":"업적","ui.records.tabDaily":"일일","ui.records.totalRuns":"총 출전","ui.records.totalClears":"수호 성공","ui.records.totalKills":"누적 처치","ui.records.bestSurvival":"최고 생존","ui.records.recentRuns":"최근 전적","ui.records.empty":"아직 기록된 밤이 없다. 첫 산문을 지켜 보시오.","ui.records.emptyTitle":"아직 지켜 낸 밤이 없다","ui.records.emptySub":"첫 산문을 지켜 내면 전적과 최고 기록이 여기에 쌓인다.","ui.records.emptyCta":"첫 출전 하러 가기","ui.records.victory":"수호 성공","ui.records.defeat":"패배","ui.codex.weapons":"무공","ui.codex.passives":"심법","ui.codex.evolutions":"오의","ui.codex.enemies":"적·마두","ui.codex.foundLabel":"발견 {found} / {total}","ui.codex.unknownEnemy":"전투에서 만나면 기록된다","ui.codex.unknownSkill":"레벨업에서 익히면 기록된다","ui.codex.unknownEvo":"6성 무공과 짝 심법 각성 시 기록된다","ui.achieve.progress":"{done} / {total} 달성","ui.achieve.done":"달성","ui.achieve.claimed":"수령 완료","ui.achieve.claimBtn":"보상 받기","ui.daily.heading":"오늘의 일일 도전","ui.daily.seedLabel":"오늘 판 번호","ui.daily.ruleLabel":"오늘의 규칙","ui.daily.startBtn":"오늘의 도전 출전","ui.daily.clearedTag":"오늘 완료","ui.daily.bestToday":"오늘 최고 기록","ui.daily.notTried":"아직 도전 전","ui.daily.titleChip":"일일 도전","ui.pause.evoGuideTitle":"오의 가능 조합","ui.pause.evoReady":"짝 보유","ui.pause.evoAwakened":"각성 완료","ui.pause.evoMissing":"필요: {partner}","ui.result.oneMore":"한 판 더","ui.result.newRecordTime":"지난 밤보다 더 오래 버텼다","ui.result.newRecordKills":"강호에 새길 만한 밤이었다","ui.result.summaryTitle":"이번 판 요약","ui.result.bestSkill":"가장 센 무공","ui.result.maxCombo":"최대 연속 처치","ui.result.damageTaken":"받은 피해","ui.result.unlockProgressTitle":"해금·경지 진행","ui.result.masteryNext":"{cur} → {next}","ui.result.masteryMax":"{cur} (최고 경지)","ui.result.nextSectUnlock":"다음 문파 · {sect}","ui.hud.comboUnit":"연참","ui.hud.bossPhase1Tag":"1단계","ui.hud.bossPhase2Tag":"2단계 · 분노 각성","ui.hud.dailyRuleBadge":"오늘 규칙 · {title}","ui.hud.dashLocked":"금지","ui.hud.ultimateCooldown":"대기","ui.bossIntro.defaultQuote":"붉은 달 아래, 오늘 밤 이 산문은 무너진다.","ui.result.nextStepsTitle":"다음 밤의 이정표","ui.result.nextUnlockedLabel":"새로 열림","ui.result.nextTrainReady":"수련 가능","ui.result.nextTrainWait":"다음 수련","ui.result.nextGoalLabel":"다음 서원","ui.result.goTrainingShort":"수련장 ›","ui.tip.dash.short":"경공(Space)으로 짧은 무적 회피!","ui.tip.ultimate.short":"절초(E) 준비 완료! 눌러 필살기 발동","ui.tip.levelUp.short":"카드 1장을 골라 익히시오 · 6성 무공+짝 심법으로 오의 각성","ui.tip.chest.short":"비급 상자 획득! 조건이 맞으면 오의로 각성한다","ui.levelup.evoPartnerBadge":"오의 짝","ui.levelup.evoPartnerLine":"짝 · {weapon}","ui.levelup.evoPartnerLineSimple":"짝 · {weapon}","ui.levelup.passiveSlotWarn":"심법 {used}/6칸 · 오의 짝 미보유: {missing}","ui.levelup.lastPassiveSlot":"마지막 심법 칸!","ui.settings.pwaSection":"화면·앱","ui.settings.fullscreen":"전체 화면","ui.settings.exitFullscreen":"전체 화면 끝","ui.settings.installApp":"홈 화면에 설치","ui.settings.exportSave":"저장 내보내기","ui.settings.importSave":"저장 가져오기","ui.settings.exportDone":"저장 파일을 내려받고 복사했다","ui.settings.importHint":"내보낸 저장 파일을 고르거나 아래에 붙여 넣으시오","ui.settings.importFile":"저장 파일 고르기","ui.settings.importApply":"가져오기 적용","ui.settings.importSuccess":"저장 기록을 불러왔다","ui.settings.importError":"올바른 저장 파일이 아니다","ui.training.shortBy":"{diff}냥 부족","ui.settings.accessSection":"접근성","ui.settings.textScale":"글자 크기","ui.settings.textScale.normal":"보통","ui.settings.textScale.large":"크게","ui.settings.textScale.xlarge":"매우 크게","ui.settings.colorblindRim":"적 테두리 색 (색약 보조)","ui.settings.rim.red":"붉은색","ui.settings.rim.orange":"주황","ui.settings.rim.cyan":"청록","ui.settings.rim.yellow":"노랑","ui.tip.skip":"확인","ui.tip.never":"다시 보지 않기","ui.tip.dash.title":"경공 (Space)","ui.tip.dash.body":"짧게 질주하며 0.25초 무적이 된다. 적에게 둘러싸였을 때 눌러 빠져나가시오.","ui.tip.ultimate.title":"절초 준비 완료 (E)","ui.tip.ultimate.body":"내공이 가득 찼다. 절초 단추를 눌러 문파 비기를 펼치시오.","ui.tip.levelUp.title":"무공 선택","ui.tip.levelUp.body":"카드 하나를 눌러 익히시오(숫자 1~3). 6성 무공과 짝 심법이 모이면 오의로 각성하며, 기본 새로고침 1회가 주어진다.","ui.tip.chest.title":"비급 상자","ui.tip.chest.body":"정예를 쓰러뜨려 얻은 상자다. 오의 조건이 맞으면 여기서 오의로 각성한다.","ui.story.skip":"건너뛰기","ui.story.next":"다음","ui.story.tapToNext":"화면을 눌러 넘기기 ›","ui.story.begin":"산문으로 출전","ui.story.replay":"이야기","story.ch01.cut1":"어둠이 가장 짙은 혈월 아래, 진짜 고수들의 밤이 시작된다.","story.ch01.cut2":"장로들이 봉인을 붙든 사이, 검은 칼날이 매화림을 덮쳤다.","story.ch01.cut3":"매화검을 쥔 서하만 남았다. 새벽이 올 때까지 버텨야 한다.","story.ch01.outro":"흑풍이 잦아든 매화림 위로 차가운 새벽빛이 조용히 스며들었다.","ui.charSelect.heading":"문파 고르기","ui.charSelect.subheading":"오늘 밤 산문을 지킬 제자를 고르시오","ui.charSelect.difficulty":"난이도","ui.charSelect.weapon":"무기","ui.charSelect.mastery":"경지","ui.charSelect.startSkill":"시작 무공","ui.charSelect.sectSkill":"문파 절기","ui.charSelect.ultimate":"절초","ui.charSelect.statAttack":"공격력","ui.charSelect.statSurvive":"생존력","ui.charSelect.statMobility":"기동력","ui.charSelect.nextStage":"장 고르기","ui.charSelect.quickPlay":"바로 출전","ui.charSelect.changeStage":"장·난이도","ui.charSelect.lockedBtn":"아직 해금되지 않음","ui.charSelect.unlockDefault":"기본 해금","ui.charSelect.unlockStage":"{stage} 수호 완료 시 해금","ui.charSelect.portraitPlaceholder":"초상 준비 중","ui.stageSelect.heading":"장 고르기","ui.stageSelect.subheading":"등불이 꺼져 가는 열 산문을 향해","ui.stageSelect.mapProgress":"산문 수호 {cleared} / {total}장","ui.mastery.title":"문파 경지","ui.mastery.sub":"삼류에서 현경까지 문파 비전을 깨우시오","ui.mastery.traitsTitle":"경지별 문파 특성","ui.mastery.traitOpen":"열림","ui.mastery.traitLocked":"잠김","ui.result.traitUnlockBanner":"경지 특성 열림 · {name} ({desc})","ui.desktop.menuKeysTitle":"메뉴 조작","ui.desktop.keyNav":"이동 · 선택","ui.desktop.keyConfirm":"확인 · 출전","ui.desktop.keyBack":"뒤로 · 닫기","ui.desktop.keyLevelUp":"레벨업 선택","ui.desktop.keyReroll":"재추첨","ui.desktop.combatKeysTitle":"전투 조작","ui.desktop.keyMove":"이동 (방향키 가능)","ui.desktop.keyDash":"경공 (짧은 무적)","ui.desktop.keyUltimate":"문파 절초","ui.desktop.keyPause":"일시정지","ui.desktop.tipTitle":"오의 각성 비결","ui.desktop.tipBody":"무공 6성과 짝 심법을 모은 뒤 비급 상자를 열면 오의로 각성한다.","ui.stageSelect.difficultyLabel":"난이도","ui.stageSelect.diff.normal":"보통","ui.stageSelect.diff.master":"고수","ui.stageSelect.diff.lethal":"생사","ui.stageSelect.diffDesc.normal":"표준 혈천교 무리 · 은자 기본","ui.stageSelect.diffDesc.master":"강한 적 · 빠른 몰림 · 은자 +50%","ui.stageSelect.diffDesc.lethal":"마두 2국면 각성 · 은자 +120%","ui.stageSelect.bossLabel":"마두","ui.stageSelect.guardianLabel":"산문 제자","ui.stageSelect.durationLabel":"하룻밤","ui.stageSelect.startRun":"밤을 지키러 가기","ui.stageSelect.stageLockedHint":"이전 장을 먼저 지켜 내야 열린다","ui.stageSelect.preparingHint":"준비 중","ui.hud.pause":"일시정지","ui.hud.kills":"처치","ui.hud.silver":"은자","ui.hud.dash":"경공","ui.hud.ultimate":"절초","ui.hud.ultimateReady":"발동","ui.hud.watch.haesi":"해시","ui.hud.watch.jasi":"자시","ui.hud.watch.chuksi":"축시","ui.hud.watch.insi":"인시","ui.hud.watch.myosi":"묘시","ui.hud.bossPhase2":"분노 각성","ui.hud.bossTag":"마두 출현","ui.hud.eventTag":"수호 사건","ui.hud.event.beacon":"봉화대 지키기","ui.hud.event.ally":"사형제 구하기","ui.hud.event.plaque":"현판 되찾기","ui.hud.event.ward":"결계석 세우기","ui.hud.eventSuccess":"수호 완료","ui.hud.eventFailed":"수호 실패","ui.hud.weaponsLabel":"무공","ui.hud.passivesLabel":"심법","ui.hud.evolutionAwaken":"오의 각성","ui.levelup.title":"무공 수련","ui.levelup.subtitle":"레벨 {level} 도달","ui.levelup.queueMore":"연속 +{count}","ui.levelup.badgeNew":"새 무공","ui.levelup.badgeNewPassive":"새 심법","ui.levelup.badgeUpgrade":"강화","ui.levelup.badgeEvolve":"오의 가능","ui.levelup.badgeAwaken":"오의 각성","ui.levelup.badgeSect":"문파 절기","ui.levelup.evolvePair":"짝 · {partner}","ui.levelup.reroll":"새로고침","ui.levelup.banish":"제외","ui.levelup.banishActiveHint":"제외할 카드를 누르시오","ui.levelup.banishCardBtn":"제외","ui.levelup.selectHint":"카드를 눌러 바로 선택","ui.pause.title":"잠시 숨을 고르다","ui.pause.resume":"이어하기","ui.pause.settings":"설정","ui.pause.abandon":"포기하기","ui.pause.abandonConfirm":"정말 포기할까요?","ui.pause.equippedWeapons":"지닌 무공","ui.pause.equippedPassives":"지닌 심법","ui.pause.emptySlot":"비어 있음","ui.pause.statMight":"내공","ui.pause.statCooldown":"재사용 대기","ui.pause.statArea":"범위","ui.pause.statMove":"이동","ui.pause.statCrit":"치명","ui.pause.statArmor":"방어","ui.result.victoryTitle":"동이 텄다","ui.result.victorySub":"긴 밤을 버텨 낸 검 끝 위로 첫 새벽빛이 내려앉았다.","ui.result.defeatTitle":"밤에 스러지다","ui.result.defeatSub":"거둔 은자는 수련장에 남아 다음 밤의 밑거름이 된다.","ui.result.survivalTime":"생존 시간","ui.result.kills":"처치 수","ui.result.silver":"획득 은자","ui.result.levelReached":"도달 레벨","ui.result.damageTableTitle":"무공별 피해","ui.result.damageColSkill":"무공","ui.result.damageColTotal":"총 피해","ui.result.damageColShare":"비중","ui.result.retry":"다시 도전","ui.result.goTraining":"수련장","ui.result.goTitle":"타이틀","ui.result.newUnlockBanner":"새 문파 해금: {names}","ui.result.rankUpBanner":"경지 돌파 · {rank}","ui.result.costumeUnlockBanner":"문파 복장 2번 해금","ui.training.heading":"수련장","ui.training.subheading":"어젯밤의 은자로 내일의 호흡을 다듬으시오","ui.training.refund":"초기화","ui.training.refundConfirm":"전액 돌려받을까요?","ui.training.refundDone":"수련 은자를 전액 돌려받았다","ui.training.invested":"투자 은자","ui.training.buy":"수련","ui.training.needSilver":"은자가 부족하다","ui.training.purchased":"{name} 수련 완료","ui.training.levelProgress":"{cur} / {max}단계","ui.settings.title":"환경 설정","ui.settings.soundSection":"소리","ui.settings.mute":"전체 음소거","ui.settings.sfx":"효과음","ui.settings.bgm":"배경음","ui.settings.music":"음악","ui.settings.visualSection":"화면과 손맛","ui.settings.quality":"화질","ui.settings.quality.auto":"자동","ui.settings.quality.low":"낮음","ui.settings.quality.medium":"보통","ui.settings.quality.high":"높음","ui.settings.shake":"화면 흔들림","ui.settings.shake.full":"강함","ui.settings.shake.reduced":"줄임","ui.settings.shake.off":"끔","ui.settings.reduceFlash":"번쩍임 줄이기","ui.settings.vibration":"진동","ui.settings.controlSection":"조작","ui.settings.leftHandMode":"왼손 모드","ui.settings.leftHandDesc":"경공·절초 단추를 왼쪽 아래로 옮긴다","ui.settings.dataSection":"저장 기록","ui.settings.resetSave":"저장 초기화","ui.settings.resetConfirm":"정말 모든 기록을 지울까요?","ui.settings.resetDone":"저장 기록을 초기화했다","ui.settings.recoveredToast":"손상된 저장을 감지해 새 기록으로 안전 복구했다","ui.settings.helpSection":"도움말과 정보","ui.settings.openHelp":"도움말","ui.settings.openCredits":"제작 표시","ui.pwa.installHintPrompt":"홈 화면에 추가하면 전체 화면으로 바로 즐길 수 있다","ui.pwa.installHintManual":"브라우저 메뉴에서 '홈 화면에 추가'하면 앱처럼 바로 열린다","ui.pwa.installNow":"설치","ui.pwa.installedToast":"홈 화면에 추가했다","ui.controls.heading":"조작 표","ui.controls.move":"이동","ui.controls.dash":"경공 회피","ui.controls.dashSub":"화면을 눌러 방향을 잡고 떼면 경공 — 급하면 빠르게 쓸어넘기기","ui.controls.ultimate":"절초","ui.controls.cards":"카드 선택","ui.controls.pause":"일시정지","ui.controls.qiChargeLabel":"기 게이지 (기 모으기)","ui.controls.qiChargeDesc":"잠시 멈추거나 적을 베면 기 게이지가 차올라 다음 공격이 강해진다","ui.controls.postDashLabel":"경공 뒤 일격","ui.controls.postDashDesc":"경공 회피 직후 첫 타격이 강해진다","ui.controls.openingBar":"이동 WASD·끌기 · 눌러서 경공 조준(급하면 쓸기/Space) · 절초 E · 일시정지 Esc/P","ui.swipeGuide.title":"화면을 눌러 방향을 잡고 떼면 경공","ui.swipeGuide.subKbd":"급하면 빠르게 쓸어넘기기 · Space","ui.swipeGuide.subTouch":"급하면 빠르게 쓸어넘기기","ui.settings.swipeDash":"쓸어넘겨 경공","ui.settings.swipeDashDesc":"화면이나 마우스를 빠르게 쓸어 경공 회피한다","ui.settings.swipeSens":"쓸어넘기기 민감도","ui.settings.swipeSens.low":"낮음","ui.settings.swipeSens.normal":"보통","ui.settings.swipeSens.high":"높음","ui.auth.heading":"강호에 이름을 남기시오","ui.auth.sub":"손님으로도 바로 밤을 지킬 수 있다","ui.auth.googleBtn":"구글로 이어하기","ui.auth.guestBtn":"손님으로 출전","ui.auth.googleSoon":"준비 중입니다","ui.auth.serverLabel":"TEST 서버","ui.auth.testNotice":"시험 운영 중 — 기록이 초기화될 수 있습니다","ui.settings.accountSection":"계정","ui.settings.accountGuest":"게스트","ui.settings.accountLinkSoon":"연결 준비 중 · 기기 저장 사용 중","ui.settings.accountLinkBtn":"Google 연결","ui.tip.dash.kbd":"마우스 쓸기·Space로 빠르게 회피(경공)","ui.tip.dash.touch":"화면을 빠르게 쓸어 회피(경공)","ui.tip.ultimate.kbd":"E 를 눌러 절초","ui.tip.ultimate.touch":"눌러서 절초 발동","ui.charSelect.nextCompanion":"동행 고르기","ui.companion.heading":"동행 고르기","ui.companion.sub":"독행 보상 강화 또는 동행 절기·합격기 선택","ui.companion.noneName":"독행","ui.companion.noneSub":"홀로 가는 길 — 아무 혜택도 없으나, 본문의 무공만이 끝없이 깊어진다.","ui.companion.noneDesc":"혼자 산문을 지키는 대신 은자·경험·절초 충전이 크게 늘어난다.","ui.companion.soloTileTag":"독행 혜택","ui.companion.sharedSkillLabel":"얻는 절기","ui.companion.jointStrikeBadge":"3분마다 합격기","ui.companion.listLabel":"독행 또는 해금된 동행 문파","ui.companion.unlockHint":"다른 장을 지켜 해금한 문파도 동행으로 부를 수 있다","ui.companion.startRun":"출진","ui.companion.alertTag":"동행 합격","ui.companion.alertJoined":"{name} 합류!","ui.result.modeSolo":"독행","ui.result.modeCompanion":"동행","ui.loading.preparing":"산문의 등불을 밝히는 중","ui.loading.ready":"출전 준비가 끝났다","ui.stageSelect.finaleBadge":"최종 결전 · 20분 특별전","ui.ending.epilogueTag":"제11장 결말 · 새벽의 종소리","ui.ending.toCredits":"제작 표시 보기","ui.ending.dawnSeal":"혈월의 밤 완결","ui.ending.viewResult":"전투 결과 보기","ui.credits.openSourceTitle":"오픈소스 도구 및 그래픽 파이프라인","ui.credits.fontsTitle":"글꼴 라이선스","ui.credits.engineTitle":"엔진 및 웹 기술","ui.credits.thanksLine":"구파일방의 밤을 끝까지 지켜 주셔서 감사합니다","ui.help.title":"무림 지침서","ui.help.sub":"조작 · 오의 조합표 · 수호 사건 · 제작 표시","ui.help.tabControls":"조작","ui.help.tabEvolutions":"오의 조합","ui.help.tabEvents":"수호 사건","ui.help.tabCredits":"제작 표시","ui.guide.move.pc":"WASD 또는 방향키로 움직이시오. 무공은 알아서 나간다.","ui.guide.move.mobile":"화면을 누르고 끌어 움직이시오. 무공은 알아서 나간다.","ui.guide.autoAttack":"가장 가까운 적을 향해 무공이 자동으로 펼쳐진다. 적을 피하며 경험 구슬을 주우시오.","ui.guide.dash":"빠르게 쓸어넘겨 회피(경공)합니다. PC는 마우스로 빠르게 끌기 또는 Space, 모바일은 화면을 빠르게 씁니다.","ui.guide.qiCharge":"멈춰 서면 운기 — 가득 차면 발경, 더 버티면 파천경이 터진다.","ui.guide.postDash":"경공 직후 짧은 순간에 나가는 일격은 피해 +50%가 합산됩니다.","ui.guide.ultimate":"내공이 가득 차면 E 또는 절초 단추로 문파 필살기를 터뜨리시오.","ui.guide.levelUp":"1~3 숫자키 또는 카드로 무공을 고르시오. 재추첨·제외 횟수는 수련장에서 늘릴 수 있다.","ui.guide.evolution":"무공 6성과 짝 심법을 모은 뒤 비급 상자를 열면 오의로 각성한다.","ui.guide.telegraph":"바닥에 붉은 예고선이 뜨면 곧 강한 공격이 떨어진다. 경공으로 빠져나가시오.","ui.guide.event.beacon":"봉화대가 부서지지 않도록 45초 동안 주변 적을 막아 내시오.","ui.guide.event.ally":"다친 사형 곁의 원 안에 30초 머물면 사형이 60초간 함께 싸운다.","ui.guide.event.plaque":"현판을 들고 달아나는 정예를 40초 안에 쓰러뜨리면 이번 판 은자가 30% 는다.","ui.guide.event.ward":"세 곳의 결계석을 차례로 5초씩 밟으면 12초 무적 결계가 선다.","ui.nickname.heading":"닉네임 정하기","ui.nickname.sub":"강호 순위와 전투 결과에 표시할 닉네임을 정해 주세요","ui.nickname.label":"닉네임","ui.nickname.placeholder":"2~8자 한글·영문·숫자","ui.nickname.randomBtn":"무작위","ui.nickname.ruleHint":"한글·영문·숫자 2~8자 (공백·특수문자 불가)","ui.nickname.confirmStart":"확인하고 시작","ui.nickname.laterHint":"설정 › 계정에서 언제든 닉네임을 바꿀 수 있습니다","ui.nickname.editLabel":"닉네임 변경","ui.nickname.saveBtn":"변경","ui.nickname.savedDone":'닉네임이 "{name}"(으)로 바뀌었습니다',"ui.nickname.invalidFallback":"올바른 닉네임을 입력해 주세요","ui.nickname.duplicateError":"이미 쓰이고 있는 닉네임입니다","ui.ranking.title":"강호 명부","ui.ranking.scopeLocal":"내 기록","ui.ranking.scopeGlobal":"전체 순위","ui.ranking.tabFastest":"장별 최단 돌파","ui.ranking.tabSurvival":"최고 생존 시간","ui.ranking.tabKills":"최다 처치","ui.ranking.tabSect":"문파별","ui.ranking.globalLockedTitle":"TEST 서버 — 계정 연결 뒤 열립니다","ui.ranking.globalLockedDesc":"지금은 이 기기의 내 기록만 집계됩니다. 계정 연결이 열리면 강호 전체 순위에 도전할 수 있습니다.","ui.ranking.viewMyRecords":"내 기록 보기","ui.ranking.emptyLocal":"아직 밤을 넘긴 기록이 없다. 첫 이름을 새겨 보시오.","ui.ranking.emptyClear":"아직 돌파한 장 기록이 없습니다. 밤을 끝까지 버텨 마두를 꺾어 보십시오.","ui.ranking.startRunBtn":"출정하러 가기","ui.ranking.myPinnedLabel":"내 최고 기록","ui.result.personalBestBanner":"스스로의 한계를 한 치 넘었다","ui.result.localRankLabel":"내 기록 순위","ui.controls.mute":"전체 음소거","ui.audio.bgmLabel":"배경음악","ui.audio.sfxLabel":"효과음","ui.audio.bgmOnToast":"배경음악 켬","ui.audio.bgmOffToast":"배경음악 끔","ui.audio.sfxOnToast":"효과음 켬","ui.audio.sfxOffToast":"효과음 끔","ui.audio.muteOnToast":"전체 소리 끔 (M)","ui.audio.muteOffToast":"전체 소리 켬 (M)","ui.audio.stateOn":"켬","ui.audio.stateOff":"끔","ui.hud.midBossTag":"소두목 출현","ui.bossIntro.midBossQuote":"앞길을 가로막는 자, 한 걸음도 나아가지 못한다.","ui.hud.nextMidBoss":"다음 소두목 {time}","ui.hud.nextBoss":"다음 보스 {time}","ui.settings.bloodEffect":"피 표현","ui.settings.bloodEffectDesc":"끄면 붉은 피 대신 담백한 먹물 표현으로 바뀝니다","ui.levelup.ownSectBadge":"본문 절기 +50%","ui.levelup.otherSectBadge":"타문 절기","ui.levelup.resonanceLine":"공명: {name}","ui.levelup.chestTitle":"비급 상자","ui.levelup.chestSub":"보물 하나를 골라 무공을 더하십시오","ui.levelup.refreshBtn":"새로고침 남은 횟수 {count}","ui.levelup.orbAvailable":"새로고침 가능","ui.levelup.orbUsed":"사용함","ui.levelup.orbLockedAria":"잠긴 새로고침 칸","ui.levelup.orbLockedHint":"수련장 혜안·업적으로 열 수 있습니다","ui.charSelect.ownSectBonusLine":"본문 절기({skill})는 위력 150% (+50% 추가) · 타문 절기는 위력 100%","ui.codex.sectSkills":"절기","ui.codex.unlockedTag":"해금됨","ui.codex.sectPowerLine":"본문 위력 150% · 타문 위력 100% (합연산)","ui.tip.qiGauge.short":"기 게이지가 가득 차면 다음 공격 위력이 크게 오릅니다","ui.coupon.section":"쿠폰","ui.coupon.placeholder":"쿠폰 번호 입력 (예: GUPA-2026)","ui.coupon.submitBtn":"사용하기","ui.coupon.ruleHint":"영문 대문자·숫자·하이픈 4~20자 (소문자는 자동 변환)","ui.coupon.rewardTitle":"쿠폰 보상을 받았습니다","ui.coupon.historyTitle":"사용한 쿠폰","ui.coupon.historyEmpty":"아직 사용한 쿠폰이 없습니다","ui.coupon.errFormat":"영문·숫자·하이픈 4~20자로 입력하시오","ui.coupon.errNotFound":"없는 쿠폰입니다","ui.coupon.errAlreadyUsed":"이미 사용한 쿠폰입니다","ui.coupon.errExpired":"기간이 지난 쿠폰입니다","ui.coupon.errRetry":"잠시 후 다시 시도하시오","ui.coupon.errLocked":"입력이 잠겼습니다 ({sec}초 뒤 다시 시도하시오)","ui.auth.signingIn":"구글 계정 연결 중…","ui.auth.errCancelled":"로그인이 취소되었다","ui.auth.errPopupBlocked":"팝업이 막혔다 — 다시 누르시오","ui.auth.errRetry":"잠시 후 다시 시도하시오","ui.auth.privacyLink":"개인정보 처리 안내","ui.auth.privacyTitle":"개인정보 처리 안내","ui.auth.privacySavedTitle":"저장하는 정보","ui.auth.privacySavedBody":"계정 식별값(고유 번호), 직접 정한 닉네임, 게임 진행 기록(수련·해금·전적)만 저장합니다.","ui.auth.privacyNotSavedTitle":"저장하지 않는 정보","ui.auth.privacyNotSavedBody":"구글 이메일 주소와 실명(이름), 전화번호는 저장하지 않습니다.","ui.auth.privacyDeleteTitle":"기록 삭제 요청 방법","ui.auth.privacyDeleteBody":"설정 창의 [저장 초기화]로 기기 기록을 바로 지울 수 있으며, 계정 식별값 삭제는 로그아웃 후 설정 안내 경로로 요청할 수 있습니다.","ui.settings.accountLinkTransfer":"지금까지의 기록과 수련을 구글 계정으로 옮겨 보존합니다","ui.settings.accountLinkGoogleBtn":"구글 계정에 연결","ui.settings.accountLinking":"연결 중…","ui.settings.accountLinkedBadge":"구글 계정 연결됨","ui.settings.accountLinkedDesc":"구글 계정으로 기록이 안전하게 연결되었습니다","ui.settings.signOutBtn":"로그아웃","ui.settings.signedOutToast":"로그아웃되었습니다","ui.levelup.recBadge":"추천","ui.levelup.recEnterHint":"Enter로 추천 선택","ui.levelup.rec.evolve":"오의까지 한 걸음","ui.levelup.rec.ownSect":"본문 무공 +50%","ui.levelup.rec.needWeapon":"공격 무공이 모자라다","ui.levelup.rec.lowHp":"체력이 위태롭다","ui.levelup.rec.bossSoon":"보스가 가깝다","ui.levelup.rec.upgrade":"주력 무공 강화","ui.levelup.rec.synergy":"조합 효율이 좋다","ui.settings.showRecommendations":"추천 표시","ui.settings.showRecommendationsDesc":"레벨업 카드에서 지금 상황에 알맞은 선택을 추천 표시한다","ui.settings.quickPickLevelUp":"한 번 눌러 바로 고르기","ui.settings.quickPickLevelUpDesc":"켜면 모바일에서 레벨업 카드를 한 번 눌러 바로 선택한다","ui.levelup.confirmBtn":"이 무공으로","ui.levelup.confirmPassiveBtn":"이 심법으로","ui.levelup.detailHeading":"선택한 카드 설명","ui.settings.dashAim":"경공 조준","ui.settings.dashAimDesc":"화면을 눌러 방향을 잡고 떼면 경공을 펼친다","ui.settings.dashAimTimeout":"시간 제한 뒤","ui.settings.dashAimTimeout.dash":"자동 경공","ui.settings.dashAimTimeout.cancel":"취소","ui.tip.bossPatternAim":"눌러서 피할 방향을 고르시오","meta.rank.rank1":"삼류","meta.rank.rank2":"이류","meta.rank.rank3":"일류","meta.rank.rank4":"절정","meta.rank.rank5":"초절정","meta.rank.rank6":"화경","meta.rank.rank7":"현경"},uo={"ui.game.tagline":"subtitle","ui.common.back":"menu.back","ui.common.confirm":"menu.confirm","ui.common.cancel":"menu.cancel","ui.common.locked":"menu.locked","ui.common.starSuffix":"levelUp.starUnit","ui.title.training":"menu.training","ui.title.settings":"menu.settings","ui.title.silverOwned":"training.silverOwned","ui.charSelect.heading":"menu.selectCharacter","ui.charSelect.difficulty":"charSelect.difficulty","ui.charSelect.startSkill":"charSelect.startSkill","ui.charSelect.sectSkill":"charSelect.sectSkill","ui.charSelect.ultimate":"charSelect.ultimate","ui.stageSelect.heading":"menu.selectStage","ui.stageSelect.diff.normal":"difficulty.normal","ui.stageSelect.diff.master":"difficulty.master","ui.stageSelect.diff.lethal":"difficulty.lethal","ui.stageSelect.diffDesc.normal":"difficulty.normalDesc","ui.stageSelect.diffDesc.master":"difficulty.masterDesc","ui.stageSelect.diffDesc.lethal":"difficulty.lethalDesc","ui.hud.kills":"kills","ui.hud.silver":"gold","ui.hud.dash":"dash","ui.hud.ultimate":"ultimate","ui.hud.watch.haesi":"nightStart","ui.hud.watch.jasi":"nightMid","ui.hud.watch.chuksi":"nightLate","ui.hud.watch.insi":"nightPreDawn","ui.hud.watch.myosi":"nightDawn","ui.hud.bossTag":"bossBanner","ui.hud.event.beacon":"beaconTitle","ui.hud.event.ally":"allyTitle","ui.hud.event.plaque":"plaqueTitle","ui.hud.event.ward":"wardTitle","ui.hud.evolutionAwaken":"evolveBanner","ui.levelup.badgeNew":"newBadge","ui.levelup.badgeAwaken":"evolveBanner","ui.levelup.reroll":"levelUp.reroll","ui.levelup.banish":"levelUp.banish","ui.result.survivalTime":"result.surviveTime","ui.result.kills":"result.kills","ui.result.silver":"result.silverEarned","ui.result.levelReached":"result.levelReached","ui.result.damageTableTitle":"result.damageBreakdown","ui.result.retry":"restart","ui.result.goTraining":"result.toTraining","ui.result.goTitle":"result.toMenu","ui.training.heading":"training.title","ui.training.buy":"training.upgrade","ui.training.needSilver":"training.notEnoughSilver","ui.settings.title":"settings.title","ui.settings.sfx":"settings.sfx","ui.settings.bgm":"settings.bgm","ui.settings.shake":"settings.screenShake","ui.settings.reduceFlash":"settings.reduceFlash","ui.settings.vibration":"settings.vibration"};function po(i){return(e,t)=>{const a=uo[e],r=zt(i&&i[e]||i&&a&&i[a]||co[e]||e);return t?r.replace(/\{(\w+)\}/g,(o,s)=>{const d=t[s];return d!==void 0?String(d):`{${s}}`}):r}}function go(i){return i===0?`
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
    `:i===1?`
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
  `}function La(i,e){const t=[`ending.cut${e}`,`story.ending.cut${e}`,`ui.ending.cut${e}`];e===1&&t.push("story.ch11.outro");for(const a of t){const r=i(a);if(r&&r!==a)return r}return e===1?"혈천교주가 쓰러지자 하늘을 덮던 붉은 달이 산산이 흩어지고, 구파일방 열 산문 위로 찬란한 아침 해가 떠올랐다.":e===2?"폐관에 들었던 장문인과 장로들이 문을 열고 나와, 밤새 산문을 지켜 낸 젊은 제자들 앞에 깊이 고개를 숙였다.":"백 년의 봉인은 다시 굳건히 섰다. 강호의 아침 바람 속에 매화 향기가 고요히 퍼져 나간다."}function ws(i){return`
    <div class="u1-credits-block">
      <div class="u1-credits-group-title">${n(i("ui.credits.openSourceTitle"))}</div>
      <div class="u1-credits-item"><strong>pixelfx</strong><span>도트 검기·불꽃·번개 전투 이펙트 시트 생성 (MIT)</span></div>
      <div class="u1-credits-item"><strong>PixelOE</strong><span>외곽선 보존 도트화 변환 파이프라인 (Apache-2.0)</span></div>
      <div class="u1-credits-item"><strong>sprite-gen</strong><span>문파 제자·적·소품 스프라이트 제작 도구</span></div>
      <div class="u1-credits-item"><strong>2dimg2motion</strong><span>원화 기반 걷기·공격 2D 동작 프레임 생성</span></div>
      <div class="u1-credits-item"><strong>sprite-stacking</strong><span>2D 적층 기반 3D 입체 석등·기둥 표현</span></div>
    </div>

    <div class="u1-credits-block">
      <div class="u1-credits-group-title">${n(i("ui.credits.fontsTitle"))}</div>
      <div class="u1-credits-item"><strong>Pretendard Variable</strong><span>본문·HUD·표 글꼴 · SIL Open Font License 1.1</span></div>
      <div class="u1-credits-item"><strong>Yeon Sung (연성)</strong><span>붓글씨 타이틀·마두 이름 · SIL Open Font License 1.1</span></div>
    </div>

    <div class="u1-credits-block">
      <div class="u1-credits-group-title">${n(i("ui.credits.engineTitle"))}</div>
      <div class="u1-credits-item"><strong>Three.js · Vite · TypeScript</strong><span>WebGL2 HD-2D 렌더러 및 빌드 (MIT / Apache-2.0)</span></div>
    </div>
  `}function ho(i,e,t,a=!1){const r=[La(e,1),La(e,2),La(e,3)];let o=0,s=a;function d(){if(!s){const c=o===r.length-1,u=r.map((g,h)=>`<div class="u1-story-prog-seg"><div class="u1-story-prog-fill ${h<o?"done":h===o?"active":""}"></div></div>`).join("");i.innerHTML=`
        <div class="u1-screen u1-story-screen u1-ending-screen">
          <div class="u1-story-stage" data-action="advance">
            <div class="u1-story-kenburns">
              ${go(o)}
            </div>
            <div class="u1-story-vignette"></div>
          </div>

          <header class="u1-story-top">
            <div class="u1-story-progress">${u}</div>
            <div class="u1-story-top-row">
              <span class="u1-story-chapter-tag">${n(e("ui.ending.epilogueTag"))}</span>
              <button type="button" class="u1-btn u1-btn-glass u1-story-skip" data-action="skip">
                ${n(e("ui.story.skip"))}
              </button>
            </div>
          </header>

          <footer class="u1-story-band" data-action="advance">
            <div class="u1-story-band-meta">
              <span class="u1-story-step-num">${o+1} / ${r.length}</span>
              <span class="u1-story-tap-hint">${n(e(c?"ui.ending.toCredits":"ui.story.tapToNext"))}</span>
            </div>
            <p class="u1-story-text">${n(r[o])}</p>
            ${c?`<button type="button" class="u1-btn u1-btn-cta" style="width:100%;margin-top:10px" data-action="next">
                     <span>${n(e("ui.ending.toCredits"))}</span>
                   </button>`:""}
          </footer>
        </div>
      `;const p=()=>{o<r.length-1?(o+=1,d()):(s=!0,d())};i.querySelector('[data-action="skip"]')?.addEventListener("click",g=>{g.stopPropagation(),s=!0,d()}),i.querySelector('[data-action="next"]')?.addEventListener("click",g=>{g.stopPropagation(),p()}),i.querySelectorAll('[data-action="advance"]').forEach(g=>{g.addEventListener("click",p)});return}i.innerHTML=`
      <div class="u1-screen u1-modern-bg u1-credits-screen">
        <header class="u1-credits-hero">
          <div class="u1-credits-seal">${n(e("ui.ending.dawnSeal"))}</div>
          <h2 class="u1-credits-title">${n(e("ui.game.titleMain"))}</h2>
          <div class="u1-credits-sub">${n(e("ui.game.titleSub"))}</div>
          <p class="u1-credits-lead">${n(e("ui.credits.thanksLine"))}</p>
        </header>

        <div class="u1-scroll-body">
          ${ws(e)}
        </div>

        <footer class="u1-sticky-bottom u1-credits-foot">
          ${t.onGoResult?`<button type="button" class="u1-btn u1-btn-cta u1-grow" data-action="result">
                   <span>${n(e("ui.ending.viewResult"))}</span>
                 </button>`:""}
          <button type="button" class="u1-btn ${t.onGoResult?"u1-btn-glass":"u1-btn-cta u1-grow"}" data-action="title">
            <span>${n(e("ui.result.goTitle"))}</span>
          </button>
        </footer>
      </div>
    `,i.querySelector('[data-action="result"]')?.addEventListener("click",()=>{t.onGoResult?.()}),i.querySelector('[data-action="title"]')?.addEventListener("click",t.onGoTitle)}d()}const fo=[{id:"power",labelKey:"ui.help.toc.power",fallback:"위력 보는 법"},{id:"controls",labelKey:"ui.help.toc.controls",fallback:"조작"},{id:"bosses",labelKey:"ui.help.toc.bosses",fallback:"보스·빈틈"},{id:"training",labelKey:"ui.help.toc.training",fallback:"수련장"},{id:"companion",labelKey:"ui.help.toc.companion",fallback:"독행·동행"},{id:"refresh",labelKey:"ui.help.toc.refresh",fallback:"새로고침"},{id:"version",labelKey:"ui.help.toc.version",fallback:"판본 갱신"},{id:"evolutions",labelKey:"ui.help.tabEvolutions",fallback:"오의 조합"},{id:"events",labelKey:"ui.help.tabEvents",fallback:"수호 사건"},{id:"credits",labelKey:"ui.help.tabCredits",fallback:"제작 표시"}];class mo{el;t;onClose;openState=!1;mode="guide";activeTab="power";manualSubTab="sects";manualSectId="huashan";manualEquippedIds=[];manualData=Kt()??{};revealAll=Pi();lastSave=null;lastData=null;constructor(e,t){this.t=e,this.onClose=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop u1-help-backdrop",this.el.style.zIndex="46",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",a=>{a.target===this.el&&this.onClose()})}isOpenModal(){return this.openState}open(e,t,a="power"){this.openState=!0,this.mode="guide",this.lastSave=e,this.lastData=t,this.activeTab=a,this.el.style.display="flex",this.render()}openManual(e,t,a){this.openState=!0,this.mode="manual",this.lastSave=e,this.lastData=t,this.manualSubTab=a?.subTab??"sects",this.manualSectId=a?.sectId??e.selectedCharacterId??"huashan",this.manualEquippedIds=a?.equippedSkillIds??[],this.revealAll=Pi(),this.el.style.display="flex",this.render(),Kt()?this.manualData=Kt()??{}:zi().then(r=>{this.manualData=r,this.openState&&this.mode==="manual"&&this.render()})}close(){this.openState&&(this.openState=!1,this.el.style.display="none",this.el.innerHTML="")}txt(e,t){const a=this.t(e);return a&&a!==e?a:t}renderPowerTab(){return`
      <div class="u1-help-list u1-help-power-list">
        <div class="u1-help-card">
          <div class="u1-help-step-head">
            <span class="u1-help-step-num u1-tabular-num">1</span>
            <strong class="u1-help-card-title">${n(this.txt("ui.help.power.s1Title","위력이란 — 기본 100%"))}</strong>
          </div>
          <p class="u1-help-card-body">${ra(this.txt("ui.help.power.s1Body","위력은 무공의 기본 피해에 적용되는 비율입니다. 아무 보너스가 없을 때 모든 무공은 기본 100%로 시전됩니다."),22)}</p>
        </div>

        <div class="u1-help-card own-highlight">
          <div class="u1-help-step-head">
            <span class="u1-help-step-num u1-tabular-num">2</span>
            <strong class="u1-help-card-title">${n(this.txt("ui.help.power.s2Title","본문 무공 150% (본문 +50%)"))}</strong>
          </div>
          <p class="u1-help-card-body">${n(this.txt("ui.help.power.s2Body","자기 문파의 시작 무공·오의·절초·문파 절기는 모두 본문 +50%가 더해져 위력 150%로 발휘됩니다. 다른 문파 무공과 공용 무공은 100%입니다."))}</p>
          <div class="u1-help-compare-grid" aria-label="본문 150%와 타문 100% 예시">
            <div class="u1-help-ex-card own">
              <div class="u1-help-ex-tag own">화산 본문</div>
              <div class="u1-help-ex-ico">${ue("plumSword",32)}</div>
              <div class="u1-help-ex-name">화산이 든 매화검</div>
              <strong class="u1-help-ex-pct u1-tabular-num">위력 150%</strong>
              <span class="u1-help-ex-sub u1-tabular-num">기본 100% + 본문 50%</span>
            </div>
            <div class="u1-help-ex-card other">
              <div class="u1-help-ex-tag">타문 무공</div>
              <div class="u1-help-ex-ico">${ue("arhatStaff",32)}</div>
              <div class="u1-help-ex-name">화산이 든 나한봉</div>
              <strong class="u1-help-ex-pct u1-tabular-num">위력 100%</strong>
              <span class="u1-help-ex-sub u1-tabular-num">기본 100%</span>
            </div>
          </div>
        </div>

        <div class="u1-help-card">
          <div class="u1-help-step-head">
            <span class="u1-help-step-num u1-tabular-num">3</span>
            <strong class="u1-help-card-title">${n(this.txt("ui.help.power.s3Title","모든 보너스는 더하기로 쌓인다"))}</strong>
          </div>
          <p class="u1-help-card-body">${n(this.txt("ui.help.power.s3Body","수련(+40%), 공명(+10%), 독행, 연계 3타, 파천경, 보스 빈틈은 전부 합연산으로 더해집니다. 따로 곱해지는 것은 치명타와 적 약화뿐입니다."))}</p>
          <div class="u1-help-stack-diagram" aria-label="150% + 40% + 10% = 200% 막대 도식">
            <div class="u1-help-stack-eq u1-tabular-num">
              <span>본문 150%</span>
              <em>+</em>
              <span>수련 40%</span>
              <em>+</em>
              <span>공명 10%</span>
              <em>=</em>
              <strong>위력 200%</strong>
            </div>
            <div class="u1-help-stack-bar">
              <span class="seg-own" style="width:75%">150%</span>
              <span class="seg-train" style="width:20%">40%</span>
              <span class="seg-res" style="width:5%">10%</span>
            </div>
            <div class="u1-help-stack-note">최종 피해 = 기본 피해 × 위력 합계 × 치명타 × 적 약화</div>
          </div>
        </div>

        <div class="u1-help-card">
          <div class="u1-help-step-head">
            <span class="u1-help-step-num u1-tabular-num">4</span>
            <strong class="u1-help-card-title">${n(this.txt("ui.help.power.s4Title","내 무공 위력 확인하는 곳"))}</strong>
          </div>
          <p class="u1-help-card-body">${n(this.txt("ui.help.power.s4Body","레벨업 3택 카드와 일시정지 창의 지닌 무공 목록에서 합계 위력을 크게, 세부 더하기 내역을 작게 바로 확인할 수 있습니다."))}</p>
        </div>

        <div class="u1-help-card">
          <div class="u1-help-step-head">
            <span class="u1-help-step-num u1-tabular-num">5</span>
            <strong class="u1-help-card-title">${n(this.txt("ui.help.power.s5Title","타문 무공·해금 규칙"))}</strong>
          </div>
          <p class="u1-help-card-body">${n(this.txt("ui.help.power.s5Body","타문 무공은 한 판에 최대 2개까지, 이미 해금한 문파의 무공만 등장합니다. 다른 문파를 해금할수록 조합 폭이 넓어집니다."))}</p>
        </div>
      </div>
    `}renderControlsTab(){const e=this.t;return`
      <div class="u1-help-diagram-strip">
        <div class="u1-help-mini-pill"><strong>이동</strong><span>드래그·WASD</span></div>
        <div class="u1-help-mini-pill"><strong>경공</strong><span>빠르게 쓸기</span></div>
        <div class="u1-help-mini-pill"><strong>절초</strong><span>E 키·터치</span></div>
        <div class="u1-help-mini-pill"><strong>운기</strong><span>멈춰서 모으기</span></div>
      </div>
      <div class="u1-help-list">
        ${[{key:"WASD · 드래그",title:"이동과 자동 공격",body:`${e("ui.guide.move.pc")} ${e("ui.guide.autoAttack")}`},{key:"길게 누르기 · 쓸기 · Space",title:"경공 조준 · 회피",body:"화면을 눌러 방향을 잡고 떼면 경공 — 급하면 빠르게 쓸어넘기기"},{key:"E · 절초",title:"문파 필살 절초",body:e("ui.guide.ultimate")},{key:"멈춰 서기",title:"운기 · 발경 · 파천경",body:"멈추면 발밑에 기가 모여 운기 상태가 됩니다. 가득 차면 발경으로 분출하고, 계속 서면 문파 고유 파천경이 터집니다. 경공을 쓰면 즉시 분출합니다."},{key:"1 · 2 · 3 / R / M",title:"빠른 단축키",body:"레벨업 1·2·3 선택, R 카드 새로고침, Esc/P 일시정지, M 전체 음소거."}].map(a=>`
              <div class="u1-help-card">
                <div class="u1-help-card-head">
                  <span class="u1-help-kbd">${n(a.key)}</span>
                  <strong class="u1-help-card-title">${n(a.title)}</strong>
                </div>
                <p class="u1-help-card-body">${n(a.body)}</p>
              </div>
            `).join("")}
      </div>
    `}renderBossesTab(){return`
      <div class="u1-help-list">
        <div class="u1-help-card">
          <strong class="u1-help-card-title">10분 밤 시간표 (1장~10장 기준)</strong>
          <div class="u1-help-timeline-grid">
            <div class="u1-help-tl-row"><em class="u1-tabular-num">03:00</em><span>첫 소두목</span><strong>비급 상자 · 은자 보상</strong></div>
            <div class="u1-help-tl-row"><em class="u1-tabular-num">06:30</em><span>둘째 소두목</span><strong>오의 각성 기회 확보</strong></div>
            <div class="u1-help-tl-row boss"><em class="u1-tabular-num">10:00</em><span>장 마두</span><strong>격파 시 산문 수호 완료</strong></div>
          </div>
          <p class="u1-help-card-body">11장 혈천교 본단은 12분 결전으로 진행되며, 판 안 시계 아래에서 다음 소두목·마두까지 남은 시간을 볼 수 있습니다.</p>
        </div>

        <div class="u1-help-card">
          <strong class="u1-help-card-title">붉은 예고선과 보스 빈틈 공략</strong>
          <p class="u1-help-card-body">바닥에 붉은 예고선이 뜨면 곧 강한 기술이 떨어집니다. 빠르게 쓸어넘겨 경공으로 피하면 직후 보스가 잠깐 숨을 고르는 빈틈이 열리며, 이때 공격에 빈틈 보너스(+30% 합연산)가 더해집니다.</p>
        </div>
      </div>
    `}renderTrainingTab(){return`
      <div class="u1-help-list">
        <div class="u1-help-card">
          <strong class="u1-help-card-title">은자로 영구 강화 16종</strong>
          <div class="u1-help-diagram-strip cols-3">
            <div class="u1-help-mini-pill"><strong>내공·체력</strong><span>위력·생존 상승</span></div>
            <div class="u1-help-mini-pill"><strong>혜안</strong><span>새로고침 +1칸</span></div>
            <div class="u1-help-mini-pill"><strong>무료 초기화</strong><span>은자 100% 환불</span></div>
          </div>
          <p class="u1-help-card-body">판이 끝날 때마다 얻은 은자로 수련장에서 16종 능력을 영구히 올릴 수 있습니다. 잘못 찍었더라도 초기화 단추로 투자한 은자를 100% 되돌려받아 자유롭게 다시 배분할 수 있습니다.</p>
        </div>
      </div>
    `}renderCompanionTab(){return`
      <div class="u1-help-list">
        <div class="u1-help-card">
          <strong class="u1-help-card-title">독행 vs 동행 출진</strong>
          <div class="u1-help-compare-grid">
            <div class="u1-help-ex-card own">
              <div class="u1-help-ex-tag own">독행</div>
              <div class="u1-help-ex-name">홀로 산문 수호</div>
              <span class="u1-help-ex-sub">본문 집중 · 성장·보상 강화</span>
            </div>
            <div class="u1-help-ex-card other">
              <div class="u1-help-ex-tag">동행</div>
              <div class="u1-help-ex-name">해금 문파 동행</div>
              <span class="u1-help-ex-sub">동행 문파 지원 · 3분마다 합격기</span>
            </div>
          </div>
          <p class="u1-help-card-body">문파 고르기 다음 단계에서 독행으로 나갈지, 해금한 다른 문파와 함께할지 고를 수 있습니다. 동행 문파를 늘리려면 각 장을 지켜 새 문파를 해금하십시오.</p>
        </div>
      </div>
    `}renderRefreshTab(){return`
      <div class="u1-help-list">
        <div class="u1-help-card">
          <strong class="u1-help-card-title">레벨업·비급 상자 카드 새로고침 (R)</strong>
          <div class="u1-help-orb-preview" aria-label="새로고침 3구슬 도식">
            <span class="u1-reroll-orb filled"></span>
            <span class="u1-reroll-orb locked">${L("lock",11)}</span>
            <span class="u1-reroll-orb locked">${L("lock",11)}</span>
            <span class="u1-help-orb-caption">기본 1회 → 최대 3회 (전부 무료 해금)</span>
          </div>
          <p class="u1-help-card-body">원하는 무공이 나오지 않으면 하단 새로고침 단추나 R 키로 카드 3장을 다시 뽑을 수 있습니다. 잠긴 구슬 2칸은 수련장 '혜안' 수련과 업적 달성으로 무료로 열 수 있습니다.</p>
        </div>
      </div>
    `}renderVersionTab(){const e=window.__GUPA_BUILD_INFO__?.buildLabel||"최신 판본";return`
      <div class="u1-help-list">
        <div class="u1-help-card">
          <div class="u1-help-card-head">
            <strong class="u1-help-card-title">판본 확인과 안전한 갱신</strong>
            <span class="u1-path-pill u1-tabular-num" style="margin-left:auto">${n(e)}</span>
          </div>
          <p class="u1-help-card-body">새 판이 올라오면 부팅·출진·타이틀 복귀 시 안내 창이 뜨며 [지금 받기]로 바로 최신 판을 받을 수 있습니다. 판 도중에는 끊기지 않고 판이 끝난 뒤 안내합니다.</p>
          <p class="u1-help-card-body">판본을 새로 받아도 수련·해금·전적 같은 기기 저장 기록은 안전하게 보존됩니다. 오프라인 실행 시 기록에는 '판본 미확인' 표시가 붙습니다.</p>
        </div>
      </div>
    `}renderEvolutionsTab(){if(!this.lastData||!this.lastSave)return"";const e=this.lastData.skills,t=new Set(this.lastSave.discoveredEvolutions??[]),a=[];for(const[r,o]of Object.entries(e)){if(o.kind!=="weapon"||!o.evolve?.needs||!o.evolve?.into)continue;const s=e[o.evolve.needs],d=e[o.evolve.into];a.push({wName:o.name,wIcon:o.icon||r,pName:s?.name??o.evolve.needs,pIcon:s?.icon||o.evolve.needs,eName:d?.name??o.evolve.into,eIcon:d?.icon||o.evolve.into,awakened:t.has(o.evolve.into)})}return`
      <div class="u1-help-intro">${n(this.t("ui.guide.evolution"))}</div>
      <div class="u1-evo-chart-list">
        ${a.map(r=>`
              <div class="u1-evo-chart-row ${r.awakened?"awakened":""}">
                <div class="u1-evo-pair-side">
                  ${ue(r.wIcon,24)}
                  <span>${n(r.wName)}</span>
                  <em class="u1-evo-op">+</em>
                  ${ue(r.pIcon,24)}
                  <span>${n(r.pName)}</span>
                </div>
                <div class="u1-evo-result-side">
                  <em class="u1-evo-arrow">→</em>
                  ${ue(r.eIcon,26)}
                  <strong>${n(r.eName)}</strong>
                </div>
              </div>
            `).join("")}
      </div>
    `}renderEventsTab(){const e=this.t;return`
      <div class="u1-help-list">
        ${[{ico:"beacon",titleKey:"ui.hud.event.beacon",descKey:"ui.guide.event.beacon",reward:"은자 · 비급 상자"},{ico:"ally",titleKey:"ui.hud.event.ally",descKey:"ui.guide.event.ally",reward:"사형 60초 합동"},{ico:"plaque",titleKey:"ui.hud.event.plaque",descKey:"ui.guide.event.plaque",reward:"은자 +30%"},{ico:"ward",titleKey:"ui.hud.event.ward",descKey:"ui.guide.event.ward",reward:"12초 무적 결계"}].map(a=>`
              <div class="u1-help-card">
                <div class="u1-help-card-head">
                  <span class="u1-help-ev-ico">${L(a.ico,16)}</span>
                  <strong class="u1-help-card-title">${n(e(a.titleKey))}</strong>
                  <span class="u1-path-pill cleared" style="margin-left:auto">${n(a.reward)}</span>
                </div>
                <p class="u1-help-card-body">${n(e(a.descKey))}</p>
              </div>
            `).join("")}
      </div>
    `}render(){const e=this.t;let t="";switch(this.activeTab){case"power":t=this.renderPowerTab();break;case"controls":t=this.renderControlsTab();break;case"bosses":t=this.renderBossesTab();break;case"training":t=this.renderTrainingTab();break;case"companion":t=this.renderCompanionTab();break;case"refresh":t=this.renderRefreshTab();break;case"version":t=this.renderVersionTab();break;case"evolutions":t=this.renderEvolutionsTab();break;case"events":t=this.renderEventsTab();break;case"credits":t=ws(e);break}const a=fo.map(s=>`
        <button
          type="button"
          class="u1-codex-pill u1-help-toc-btn ${this.activeTab===s.id?"active":""}"
          data-help-tab="${s.id}"
          role="tab"
          aria-selected="${this.activeTab===s.id}"
        >${n(this.txt(s.labelKey,s.fallback))}</button>
      `).join(""),r=this.mode==="manual";r&&this.lastSave&&this.lastData&&(t=ao({save:this.lastSave,data:this.lastData,manual:this.manualData,subTab:this.manualSubTab,selectedSectId:this.manualSectId,revealAll:this.revealAll,equippedSkillIds:this.manualEquippedIds}));const o=`
      <div class="u1-seg-pill u1-help-mode-seg" role="tablist" aria-label="도감과 도움말 전환">
        <button type="button" class="u1-seg-pill-btn ${r?"active":""}" data-help-mode="manual">무공 도감</button>
        <button type="button" class="u1-seg-pill-btn ${r?"":"active"}" data-help-mode="guide">도움말</button>
      </div>
    `;this.el.innerHTML=`
      <div class="u1-sheet-panel u1-hub-sheet u1-help-sheet ${r?"is-manual":""}">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div style="min-width:0">
            <div class="u1-sheet-title">${n(r?"무공 도감":e("ui.help.title"))}</div>
            <div class="u1-sheet-sub">${n(r?"열 문파의 무공·절기·오의·적 패턴 매뉴얼":this.txt("ui.help.tocSub","항목을 눌러 그림과 함께 살펴보시오"))}</div>
          </div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${n(e("ui.common.close"))}">
            ${L("close",18)}
          </button>
        </div>

        ${o}
        ${r?"":`<div class="u1-help-toc-bar" role="tablist" aria-label="도움말 목차">${a}</div>`}

        <div class="u1-sheet-body">${t}</div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${n(e("ui.common.close"))}</span>
          </button>
        </div>
      </div>
    `,ze(this.el),Xe(this.el),this.el.querySelectorAll('[data-action="close"]').forEach(s=>{s.addEventListener("click",()=>this.onClose())}),this.el.querySelectorAll("[data-help-mode]").forEach(s=>{s.addEventListener("click",()=>{const d=s.dataset.helpMode;!d||d===this.mode||(this.mode=d,d==="manual"&&!Kt()&&zi().then(c=>{this.manualData=c,this.openState&&this.mode==="manual"&&this.render()}),this.render())})}),this.el.querySelectorAll("[data-manual-sub]").forEach(s=>{s.addEventListener("click",()=>{const d=s.dataset.manualSub;d&&d!==this.manualSubTab&&(this.manualSubTab=d,this.render())})}),this.el.querySelectorAll("[data-manual-sect]").forEach(s=>{s.addEventListener("click",()=>{const d=s.dataset.manualSect;d&&d!==this.manualSectId&&(this.manualSectId=d,this.render())})}),this.el.querySelector('[data-action="toggle-reveal-all"]')?.addEventListener("change",s=>{const d=s.target.checked;this.revealAll=d,Jn(d),this.render()}),this.el.querySelectorAll("[data-help-tab]").forEach(s=>{s.addEventListener("click",()=>{const d=s.dataset.helpTab;d&&d!==this.activeTab&&(this.activeTab=d,this.render())})})}}const ja=20.5,Di=2*Math.PI*ja,Fa=35,Lt=2*Math.PI*Fa,Ua=9.5,Ni=2*Math.PI*Ua,Yt=4,qi=3,bo=10,nt=64,xo={noDash:"경공 금지",no_dash:"경공 금지",threeWeapons:"무공 3칸 제한",three_weapons:"무공 3칸 제한",glassCannon:"배수의 진",glass_cannon:"배수의 진",eliteSwarm:"정예 강습",elite_hunt:"정예 강습",ironNight:"혈월 폭주",blood_moon_surge:"혈월 폭주",no_ult:"절초 봉인"};function Oi(){try{const i=new URLSearchParams(window.location.search).get("rule");return i?i.trim():null}catch{return null}}function vo(i){const e=Rs.find(t=>t.id===i);return e?e.title:xo[i]??i}class yo{el;t;callbacks;nightEdgeEl;lowHpEdgeEl;xpFillEl;lvTagEl;moonIconEl;clockDigitsEl;nextBossCountdownEl;milestoneEls;dailyRuleBadgeEl;killsValEl;silverValEl;comboWrapEl;comboNumEl;weaponRowEl;passiveRowEl;feetHpEl;feetHpFillEl;feetShieldEl;perfEl;bossBannerEl;bossNameEl;bossPhaseEl;bossHpNumEl;bossFillEl;eventBannerEl;eventIcoEl;eventRingEl;eventTitleEl;eventTimeEl;eventFillEl;eventDirWrapEl;eventDirArrowEl;eventDirDistEl;edgeIndicators=[];dashBtnEl;dashRingEl;dashCdEl;dashChargeEl;ultBtnEl;ultRingEl;ultSubEl;openingCtrlBarEl;swipeGuideEl;companionAlertEl;openingCtrlTimer=null;swipeGuideTimer=null;companionAlertTimer=null;lastWeaponSig="";lastPassiveSig="";lastIsDawn=!1;lastEventType="";lastBossIdShown="";bossVisible=!1;eventVisible=!1;perfVisible=!1;lastKills=0;lastSilver=0;lastKillAtSec=-99;killRingTimes=new Float64Array(nt);killRingDeltas=new Int32Array(nt);killRingHead=0;killRingCount=0;maxCombo=0;lastHp=null;damageTaken=0;activeDailyRuleId=null;activeDailyRuleTitle="";gameData=null;cachedStageId="";cachedSchedule=[];setGameData(e){this.gameData=e,this.cachedStageId="",this.cachedSchedule=[]}constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-hud",this.buildDom()}setDailyRule(e){this.activeDailyRuleId=e?.id??null,this.activeDailyRuleTitle=e?.title??"",this.activeDailyRuleTitle?(this.dailyRuleBadgeEl.textContent=this.t("ui.hud.dailyRuleBadge",{title:this.activeDailyRuleTitle}),this.dailyRuleBadgeEl.style.display="inline-flex"):(this.dailyRuleBadgeEl.style.display="none",this.dailyRuleBadgeEl.textContent="")}hasTopBanner(){return this.bossVisible||this.eventVisible}hasPerfChip(){return this.perfVisible}getRunTelemetry(){return{maxCombo:this.maxCombo,damageTaken:Math.round(this.damageTaken)}}resetRunTracking(){this.lastBossIdShown="",this.lastWeaponSig="",this.lastPassiveSig="",this.bossVisible=!1,this.eventVisible=!1,this.perfVisible=!1,this.lastKills=0,this.lastSilver=0,ne("hud-silver"),this.lastKillAtSec=-99,this.killRingHead=0,this.killRingCount=0,this.maxCombo=0,this.lastHp=null,this.damageTaken=0,this.bossBannerEl.style.display="none",this.eventBannerEl.style.display="none",this.comboWrapEl.style.display="none",this.feetHpEl?.classList.remove("low-hp-pulse"),this.ultBtnEl.classList.remove("first-ready-pulse"),this.hideOpeningControlBar(),this.hideSwipeDashGuide(),this.hideCompanionAlert();for(const e of this.edgeIndicators)e.root.style.display="none"}setFirstUltHighlight(e){this.ultBtnEl.classList.toggle("first-ready-pulse",e)}showOpeningControlBar(e=3e3){this.openingCtrlTimer!==null&&(window.clearTimeout(this.openingCtrlTimer),this.openingCtrlTimer=null),this.openingCtrlBarEl.textContent=this.t("ui.controls.openingBar"),this.openingCtrlBarEl.classList.remove("fading"),this.openingCtrlBarEl.style.display="inline-flex",this.openingCtrlTimer=window.setTimeout(()=>{this.openingCtrlBarEl.classList.add("fading"),this.openingCtrlTimer=window.setTimeout(()=>{this.openingCtrlBarEl.style.display="none",this.openingCtrlBarEl.classList.remove("fading"),this.openingCtrlTimer=null},260)},Math.max(400,e-260))}hideOpeningControlBar(){this.openingCtrlTimer!==null&&(window.clearTimeout(this.openingCtrlTimer),this.openingCtrlTimer=null),this.openingCtrlBarEl&&(this.openingCtrlBarEl.style.display="none",this.openingCtrlBarEl.classList.remove("fading"))}showSwipeDashGuide(e,t=3e3){this.swipeGuideTimer!==null&&(window.clearTimeout(this.swipeGuideTimer),this.swipeGuideTimer=null);const a=this.t("ui.swipeGuide.title"),r=e?this.t("ui.swipeGuide.subKbd"):this.t("ui.swipeGuide.subTouch");this.swipeGuideEl.innerHTML=`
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
        <div class="u1-swipe-guide-title">${n(a)}</div>
        <div class="u1-swipe-guide-sub">${n(r)}</div>
      </div>
    `,this.swipeGuideEl.classList.remove("fading"),this.swipeGuideEl.style.display="flex",this.swipeGuideTimer=window.setTimeout(()=>{this.swipeGuideEl.classList.add("fading"),this.swipeGuideTimer=window.setTimeout(()=>{this.swipeGuideEl.style.display="none",this.swipeGuideEl.classList.remove("fading"),this.swipeGuideEl.innerHTML="",this.swipeGuideTimer=null},260)},Math.max(500,t-260))}hideSwipeDashGuide(){this.swipeGuideTimer!==null&&(window.clearTimeout(this.swipeGuideTimer),this.swipeGuideTimer=null),this.swipeGuideEl&&(this.swipeGuideEl.style.display="none",this.swipeGuideEl.classList.remove("fading"),this.swipeGuideEl.innerHTML="")}showCompanionAlert(e,t,a,r,o,s,d=3400){this.companionAlertTimer!==null&&(window.clearTimeout(this.companionAlertTimer),this.companionAlertTimer=null);const c=de(e,r,o,"avatar",a);this.companionAlertEl.style.setProperty("--ally-color",r),this.companionAlertEl.innerHTML=`
      <div class="u1-comp-alert-avatar">${c}</div>
      <div class="u1-comp-alert-copy">
        <div class="u1-comp-alert-tag">${n(this.t("ui.companion.alertTag"))}</div>
        <div class="u1-comp-alert-name">${n(t)} ${n(a)}</div>
        <div class="u1-comp-alert-skill">${n(s)}</div>
      </div>
    `,ze(this.companionAlertEl),this.companionAlertEl.classList.remove("leaving"),this.companionAlertEl.style.display="flex",this.companionAlertTimer=window.setTimeout(()=>{this.companionAlertEl.classList.add("leaving"),this.companionAlertTimer=window.setTimeout(()=>{this.companionAlertEl.style.display="none",this.companionAlertEl.classList.remove("leaving"),this.companionAlertEl.innerHTML="",this.companionAlertTimer=null},240)},Math.max(800,d-240))}hideCompanionAlert(){this.companionAlertTimer!==null&&(window.clearTimeout(this.companionAlertTimer),this.companionAlertTimer=null),this.companionAlertEl&&(this.companionAlertEl.style.display="none",this.companionAlertEl.classList.remove("leaving"),this.companionAlertEl.innerHTML="")}buildDom(){const e=this.t,t=Array.from({length:Yt},(r,o)=>`
      <div class="u1-edge-ind" data-edge-idx="${o}" style="display:none" aria-hidden="true">
        <span class="u1-edge-ind-arrow" data-edge-arrow>${L("arrow",12)}</span>
        <span class="u1-edge-ind-ico" data-edge-ico>${L("skull",13)}</span>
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
            <button type="button" class="u1-hud-pause-btn" data-action="pause" aria-label="${n(e("ui.hud.pause"))}">
              ${L("pause",18)}
            </button>
          </div>

          <div class="u1-hud-clock-float" aria-label="밤 시계">
            <div class="u1-hud-clock-main">
              <span class="u1-clock-moon-icon" data-ref="moonIcon">${L("moon",18)}</span>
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
            <div class="u1-float-stat" title="${n(e("ui.hud.kills"))}">
              ${L("skull",14)}
              <span data-ref="kills">0</span>
            </div>
            <div class="u1-float-stat silver" title="${n(e("ui.hud.silver"))}">
              ${L("silver",14)}
              <span data-ref="silver">0</span>
            </div>
            <div class="u1-combo-pill" data-ref="comboWrap" style="display:none" aria-live="polite">
              <strong data-ref="comboNum">0</strong>
              <span>${n(e("ui.hud.comboUnit"))}</span>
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
              <circle class="u1-event-ring-bg" cx="12" cy="12" r="${Ua}"/>
              <circle class="u1-event-ring-fg" data-ref="eventRing" cx="12" cy="12" r="${Ua}"
                stroke-dasharray="${Ni.toFixed(1)}" stroke-dashoffset="0"/>
            </svg>
            <div class="u1-event-ico" data-ref="eventIco">${L("beacon",11)}</div>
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
            <span data-ref="eventDirArrow" style="display:inline-flex">${L("arrow",12)}</span>
            <span data-ref="eventDirDist"></span>
          </div>
        </div>

        <div class="u1-perf-chip" data-ref="perf" style="display:none"></div>

        <!-- QA-040 Fixed: Skill strip lives inside .u1-hud-top flex stack so it NEVER overlaps Boss HP, Defense Event, or ?perf=1! -->
        <div class="u1-skill-rail" aria-label="장비 무공과 심법">
          <div class="u1-skill-row" data-ref="weapons" aria-label="${n(e("ui.hud.weaponsLabel"))}"></div>
          <div class="u1-skill-row" data-ref="passives" aria-label="${n(e("ui.hud.passivesLabel"))}"></div>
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
          <button type="button" class="u1-glass-orb-btn u1-dash-btn u1-dash-compact" data-action="dash" aria-label="${n(e("ui.hud.dash"))}">
            <svg class="u1-ring-svg" viewBox="0 0 48 48" aria-hidden="true">
              <circle class="u1-ring-track" cx="24" cy="24" r="${ja}"/>
              <circle class="u1-ring-progress" data-ref="dashRing" cx="24" cy="24" r="${ja}"
                stroke-dasharray="${Di.toFixed(1)}" stroke-dashoffset="0"/>
            </svg>
            <div class="u1-orb-inner">
              ${L("dash",16)}
              <span class="u1-orb-label u1-dash-compact-label">${n(e("ui.hud.dash"))}</span>
            </div>
            <div class="u1-orb-cd-mask" data-ref="dashCd" style="display:none"></div>
            <span class="u1-charge-pip" data-ref="dashCharge" style="display:none">1</span>
            <kbd class="u1-key-cap u1-orb-keycap dash-compact" aria-hidden="true">Space</kbd>
          </button>

          <button type="button" class="u1-glass-orb-btn u1-ult-btn" data-action="ultimate" aria-label="${n(e("ui.hud.ultimate"))}">
            <svg class="u1-ring-svg" viewBox="0 0 78 78" aria-hidden="true">
              <circle class="u1-ring-track" cx="39" cy="39" r="${Fa}"/>
              <circle class="u1-ring-progress" data-ref="ultRing" cx="39" cy="39" r="${Fa}"
                stroke-dasharray="${Lt.toFixed(1)}" stroke-dashoffset="${Lt.toFixed(1)}"/>
            </svg>
            <div class="u1-orb-inner">
              ${L("ultimate",24)}
              <span class="u1-orb-label">${n(e("ui.hud.ultimate"))}</span>
              <span class="u1-orb-sub" data-ref="ultSub">0%</span>
            </div>
            <kbd class="u1-key-cap u1-orb-keycap ult" aria-hidden="true">E</kbd>
          </button>
        </div>
      </div>
    `,this.nightEdgeEl=this.el.querySelector('[data-ref="nightEdge"]'),this.lowHpEdgeEl=this.el.querySelector('[data-ref="lowHpEdge"]'),this.xpFillEl=this.el.querySelector('[data-ref="xpFill"]'),this.lvTagEl=this.el.querySelector('[data-ref="lvTag"]'),this.moonIconEl=this.el.querySelector('[data-ref="moonIcon"]'),this.clockDigitsEl=this.el.querySelector('[data-ref="clockDigits"]'),this.nextBossCountdownEl=this.el.querySelector('[data-ref="nextBossCountdown"]'),this.milestoneEls=this.el.querySelectorAll(".u1-clock-milestone"),this.dailyRuleBadgeEl=this.el.querySelector('[data-ref="dailyRuleBadge"]'),this.killsValEl=this.el.querySelector('[data-ref="kills"]'),this.silverValEl=this.el.querySelector('[data-ref="silver"]'),this.comboWrapEl=this.el.querySelector('[data-ref="comboWrap"]'),this.comboNumEl=this.el.querySelector('[data-ref="comboNum"]'),this.weaponRowEl=this.el.querySelector('[data-ref="weapons"]'),this.passiveRowEl=this.el.querySelector('[data-ref="passives"]'),this.feetHpEl=this.el.querySelector(".u1-feet-hp"),this.feetHpFillEl=this.el.querySelector('[data-ref="feetHpFill"]'),this.feetShieldEl=this.el.querySelector('[data-ref="feetShield"]'),this.perfEl=this.el.querySelector('[data-ref="perf"]'),this.bossBannerEl=this.el.querySelector('[data-ref="bossBanner"]'),this.bossNameEl=this.el.querySelector('[data-ref="bossName"]'),this.bossPhaseEl=this.el.querySelector('[data-ref="bossPhase"]'),this.bossHpNumEl=this.el.querySelector('[data-ref="bossHpNum"]'),this.bossFillEl=this.el.querySelector('[data-ref="bossFill"]'),this.eventBannerEl=this.el.querySelector('[data-ref="eventBanner"]'),this.eventIcoEl=this.el.querySelector('[data-ref="eventIco"]'),this.eventRingEl=this.el.querySelector('[data-ref="eventRing"]'),this.eventTitleEl=this.el.querySelector('[data-ref="eventTitle"]'),this.eventTimeEl=this.el.querySelector('[data-ref="eventTime"]'),this.eventFillEl=this.el.querySelector('[data-ref="eventFill"]'),this.eventDirWrapEl=this.el.querySelector('[data-ref="eventDirWrap"]'),this.eventDirArrowEl=this.el.querySelector('[data-ref="eventDirArrow"]'),this.eventDirDistEl=this.el.querySelector('[data-ref="eventDirDist"]'),this.edgeIndicators=Array.from(this.el.querySelectorAll("[data-edge-idx]")).map(r=>({root:r,arrow:r.querySelector("[data-edge-arrow]"),ico:r.querySelector("[data-edge-ico]"),dist:r.querySelector("[data-edge-dist]"),lastKind:"elite"})),this.dashBtnEl=this.el.querySelector('[data-action="dash"]'),this.dashRingEl=this.el.querySelector('[data-ref="dashRing"]'),this.dashCdEl=this.el.querySelector('[data-ref="dashCd"]'),this.dashChargeEl=this.el.querySelector('[data-ref="dashCharge"]'),this.ultBtnEl=this.el.querySelector('[data-action="ultimate"]'),this.ultRingEl=this.el.querySelector('[data-ref="ultRing"]'),this.ultSubEl=this.el.querySelector('[data-ref="ultSub"]'),this.openingCtrlBarEl=this.el.querySelector('[data-ref="openingCtrlBar"]'),this.swipeGuideEl=this.el.querySelector('[data-ref="swipeGuide"]'),this.companionAlertEl=this.el.querySelector('[data-ref="companionAlert"]'),this.el.querySelector('[data-action="pause"]').addEventListener("click",()=>this.callbacks.onPause()),this.bindDashAimButton(),this.ultBtnEl.addEventListener("click",()=>this.callbacks.onUltimate())}bindDashAimButton(){const e=this.dashBtnEl;let t=null,a=!1,r=null,o=0,s=0,d=0,c=0,u=!1;const p=(f,x,v)=>{window.dispatchEvent(new CustomEvent("gupa:dash-aim",{detail:{phase:f,dirX:x,dirY:v,source:"dash-button"}}));const k=window.__game;f==="start"?k?.dashAimStart?.(x,v):f==="move"?k?.dashAimMove?.(x,v):k?.dashAimEnd?.(x,v,f==="cancel")},g=()=>{t!==null&&(window.clearTimeout(t),t=null),e.classList.remove("aiming")};e.addEventListener("pointerdown",f=>{if(e.disabled)return;r=f.pointerId,o=f.clientX,s=f.clientY,d=0,c=0,a=!1,u=!1;try{e.setPointerCapture(f.pointerId)}catch{}document.documentElement.dataset.dashAim!=="0"&&(t=window.setTimeout(()=>{t=null,a=!0,e.classList.add("aiming"),p("start",d,c)},140))}),e.addEventListener("pointermove",f=>{if(r!==f.pointerId)return;const x=f.clientX-o,v=f.clientY-s,k=Math.hypot(x,v);k>6&&(d=x/k,c=v/k),a&&p("move",d,c)});const h=(f,x)=>{r===f.pointerId&&(r=null,g(),u=!0,a?(a=!1,p(x?"cancel":"end",d,c)):x||this.callbacks.onDash())};e.addEventListener("pointerup",f=>h(f,!1)),e.addEventListener("pointercancel",f=>h(f,!0)),e.addEventListener("click",()=>{if(u){u=!1;return}this.callbacks.onDash()})}setLeftHandMode(e){this.el.classList.toggle("left-hand",e)}update(e){const t=Math.max(1,e.stageDurationSec||600),a=Math.max(0,Math.min(1,e.elapsedSec/t));e.stageId&&e.stageId!==this.cachedStageId&&(this.cachedStageId=e.stageId,this.cachedSchedule=ca(e.stageId,this.gameData?.stages,this.gameData?.enemies),this.milestoneEls.forEach((f,x)=>{const v=this.cachedSchedule[x];v&&(f.dataset.ms=Math.min(.99,v.atSec/t).toFixed(2),f.title=`${le(v.atSec)} ${v.name}`)}));const r=Math.max(0,Math.min(100,e.xp/Math.max(1,e.xpToNext)*100));if(this.xpFillEl.style.width=`${r.toFixed(1)}%`,this.lvTagEl.textContent=`${this.t("ui.common.levelPrefix")} ${Math.max(1,Math.floor(e.level))}`,this.clockDigitsEl.textContent=le(e.elapsedSec),this.nextBossCountdownEl){const x=!!(e.boss&&e.boss.hp>0)?null:this.cachedSchedule.find(v=>v.atSec>e.elapsedSec+.5);if(x){const v=Math.max(0,Math.ceil(x.atSec-e.elapsedSec)),k=x.kind==="midboss"?this.t("ui.hud.nextMidBoss",{time:le(v)}):this.t("ui.hud.nextBoss",{time:le(v)});this.nextBossCountdownEl.textContent!==k&&(this.nextBossCountdownEl.textContent=k),this.nextBossCountdownEl.classList.toggle("soon",v<=15),this.nextBossCountdownEl.style.display="inline-flex"}else this.nextBossCountdownEl.style.display="none"}const o=a>=.92;o!==this.lastIsDawn&&(this.lastIsDawn=o,this.moonIconEl.innerHTML=L(o?"sun":"moon",18)),a<.45?(this.moonIconEl.style.color="#ef5a52",this.nightEdgeEl.style.boxShadow="inset 0 0 42px rgba(176, 36, 44, 0.20)"):a<.85?(this.moonIconEl.style.color="#f29563",this.nightEdgeEl.style.boxShadow="inset 0 0 42px rgba(188, 86, 54, 0.14)"):(this.moonIconEl.style.color="#ffd479",this.nightEdgeEl.style.boxShadow="inset 0 0 54px rgba(250, 198, 108, 0.26)"),this.milestoneEls.forEach(f=>{const x=Number(f.dataset.ms??1);f.classList.toggle("passed",a>=x)}),this.killsValEl.textContent=F(e.kills);const s=Math.max(0,Math.round(e.silver));if(s!==this.lastSilver){const f=this.lastSilver;this.lastSilver=s,s-f>=15?(ne("hud-silver"),be({el:this.silverValEl,from:f,to:s,durationMs:380,format:x=>F(Math.round(x)),scope:"hud-silver",popOnFinish:!0,sound:"none"})):(ne("hud-silver"),this.silverValEl.textContent=F(s))}const d=e.dailyRuleId||this.activeDailyRuleId||Oi();e.dailyRuleTitle&&e.dailyRuleTitle!==this.activeDailyRuleTitle?this.setDailyRule({id:d??"custom",title:e.dailyRuleTitle}):d&&!this.activeDailyRuleTitle&&this.setDailyRule({id:d,title:vo(d)}),this.updateComboAndTelemetry(e);const c=Math.max(1,e.maxHp),p=Math.max(0,Math.min(c,e.hp))/c*100,g=Math.min(100,Math.max(0,e.shield)/c*100);if(this.feetHpFillEl.style.width=`${p.toFixed(1)}%`,this.feetHpFillEl.classList.toggle("healthy",p>45),g>0){const f=Math.max(0,Math.min(p,100-g));this.feetShieldEl.style.display="block",this.feetShieldEl.style.left=`${f.toFixed(1)}%`,this.feetShieldEl.style.width=`${g.toFixed(1)}%`}else this.feetShieldEl.style.display="none";const h=p>0&&p<30;this.lowHpEdgeEl.classList.toggle("active",h),this.feetHpEl.classList.toggle("low-hp-pulse",h),this.updateWeaponRow(e.weapons),this.updatePassiveRow(e.passives),this.updateBossInPlace(e.boss),this.updateEventInPlace(e.defenseEvent),this.updateOffscreenIndicatorsInPlace(e),this.updateActionButtons(e),e.perf?(this.perfVisible=!0,this.perfEl.style.display="block",this.perfEl.textContent=`FPS ${Math.round(e.perf.fps)} · 적 ${e.perf.enemies} · 투사체 ${e.perf.projectiles} · 구슬 ${e.perf.orbs}`):(this.perfVisible=!1,this.perfEl.style.display="none")}updateComboAndTelemetry(e){this.lastHp!==null&&e.hp<this.lastHp&&(this.damageTaken+=this.lastHp-e.hp),this.lastHp=e.hp;let t=0;if(typeof e.killStreak=="number")t=Math.max(0,Math.floor(e.killStreak));else{const r=e.elapsedSec;if(e.kills<this.lastKills)this.lastKills=e.kills,this.killRingHead=0,this.killRingCount=0,this.lastKillAtSec=-99;else if(e.kills>this.lastKills){const o=e.kills-this.lastKills,s=r-this.lastKillAtSec;if(this.lastKills=e.kills,this.lastKillAtSec=r,!(s>5&&o>80)){const d=(this.killRingHead+this.killRingCount)%nt;this.killRingCount<nt?(this.killRingTimes[d]=r,this.killRingDeltas[d]=o,this.killRingCount+=1):(this.killRingTimes[this.killRingHead]=r,this.killRingDeltas[this.killRingHead]=o,this.killRingHead=(this.killRingHead+1)%nt)}}for(;this.killRingCount>0&&r-this.killRingTimes[this.killRingHead]>qi;)this.killRingHead=(this.killRingHead+1)%nt,this.killRingCount-=1;if(r-this.lastKillAtSec<=qi)for(let o=0;o<this.killRingCount;o+=1)t+=this.killRingDeltas[(this.killRingHead+o)%nt]}t>this.maxCombo&&(this.maxCombo=t),t>=bo&&(t<e.kills||e.elapsedSec<=4)?(this.comboWrapEl.style.display="inline-flex",this.comboNumEl.textContent=F(t),this.comboWrapEl.classList.toggle("hot",t>=20&&t<45),this.comboWrapEl.classList.toggle("blazing",t>=45)):this.comboWrapEl.style.display="none"}updateWeaponRow(e){const t=e.map(a=>`${a.id}:${a.level}:${a.evolved?1:0}`).join("|");t!==this.lastWeaponSig&&(this.lastWeaponSig=t,this.weaponRowEl.innerHTML=e.slice(0,6).map(a=>{const r=a.evolved?'<span class="u1-mini-dot evolved"></span>':Array.from({length:Math.min(6,a.level)},()=>'<span class="u1-mini-dot"></span>').join("");return`
          <div class="u1-mini-orb" title="${n(a.name||a.id||"")}">
            <div class="u1-mini-circle ${a.evolved?"evolved":""}">${ue(a.icon||a.id,24)}</div>
            <div class="u1-mini-dots">${r}</div>
          </div>
        `}).join(""),Xe(this.weaponRowEl))}updatePassiveRow(e){const t=e.map(a=>`${a.id}:${a.level}`).join("|");t!==this.lastPassiveSig&&(this.lastPassiveSig=t,this.passiveRowEl.innerHTML=e.slice(0,6).map(a=>{const r=Array.from({length:Math.min(5,a.level)},()=>'<span class="u1-mini-dot"></span>').join("");return`
          <div class="u1-mini-orb" title="${n(a.name||a.id||"")}">
            <div class="u1-mini-circle passive">${ue(a.icon||a.id,24)}</div>
            <div class="u1-mini-dots">${r}</div>
          </div>
        `}).join(""),Xe(this.passiveRowEl))}updateBossInPlace(e){if(!e){this.bossVisible&&(this.bossVisible=!1,this.bossBannerEl.style.display="none");return}this.bossVisible||(this.bossVisible=!0,this.bossBannerEl.style.display="block"),e.id!==this.lastBossIdShown&&(this.lastBossIdShown=e.id,this.callbacks.onBossAppear?.(e));const t=Math.max(0,Math.min(100,e.hp/Math.max(1,e.maxHp)*100)),a=e.phase===3,r=e.phase===2||!a&&t<=50;this.bossNameEl.textContent=e.name,this.bossPhaseEl.textContent=a?"3단계":r?this.t("ui.hud.bossPhase2Tag"):this.t("ui.hud.bossPhase1Tag"),this.bossPhaseEl.classList.toggle("phase2",r||a),this.bossFillEl.classList.toggle("phase2",r||a),this.bossHpNumEl.textContent=`${F(e.hp)} / ${F(e.maxHp)}`,this.bossFillEl.style.width=`${t.toFixed(1)}%`}updateEventInPlace(e){if(!e){this.eventVisible&&(this.eventVisible=!1,this.eventBannerEl.style.display="none");return}this.eventVisible||(this.eventVisible=!0,this.eventBannerEl.style.display="flex");const t=e.type==="beacon"||e.type==="ally"||e.type==="plaque"||e.type==="ward"?e.type:"beacon";t!==this.lastEventType&&(this.lastEventType=t,this.eventIcoEl.innerHTML=L(t,11));const a=e.title||this.t(`ui.hud.event.${e.type}`),r=Math.max(0,Math.min(100,e.progress*100)),o=Math.max(0,Math.min(1,e.remainingSec/Math.max(1,e.durationSec||30)));this.eventRingEl.style.strokeDashoffset=(Ni*(1-o)).toFixed(1);let s=`${Math.max(0,Math.ceil(e.remainingSec))}${this.t("ui.common.secUnit")}`;e.status==="success"&&(s=this.t("ui.hud.eventSuccess")),e.status==="failed"&&(s=this.t("ui.hud.eventFailed")),this.eventTitleEl.textContent=a,this.eventTimeEl.textContent=s,this.eventFillEl.style.width=`${r.toFixed(1)}%`,this.eventDirWrapEl.style.display="none",this.eventDirArrowEl.style.transform="",this.eventDirDistEl.textContent=""}updateOffscreenIndicatorsInPlace(e){const t=[];if(Array.isArray(e.offscreenIndicators)){for(const r of e.offscreenIndicators)if(t.push(r),t.length>=Yt)break}const a=e.defenseEvent;a&&a.status!=="success"&&a.status!=="failed"&&typeof a.dirX=="number"&&typeof a.dirY=="number"&&(a.distanceMeters===void 0||a.distanceMeters>=2)&&t.length<Yt&&!t.some(r=>r.kind==="event")&&t.push({id:`event_${a.type}`,kind:"event",eventType:a.type,dirX:a.dirX,dirY:a.dirY,distanceMeters:a.distanceMeters});for(let r=0;r<Yt;r+=1){const o=this.edgeIndicators[r],s=t[r];if(!s){o.root.style.display="none";continue}const d=Math.hypot(s.dirX,s.dirY)||1,c=s.dirX/d,u=s.dirY/d,p=Math.max(7,Math.min(93,50+c*44)),g=Math.max(19,Math.min(81,50+u*34)),h=Math.atan2(u,c)*180/Math.PI+90;o.root.style.display="flex",o.root.style.left=`${p.toFixed(1)}%`,o.root.style.top=`${g.toFixed(1)}%`,o.root.className=`u1-edge-ind kind-${s.kind}`,o.arrow.style.transform=`rotate(${h.toFixed(0)}deg)`,o.dist.textContent=typeof s.distanceMeters=="number"?`${Math.round(s.distanceMeters)}m`:"";const f=s.kind==="chest"?"chest":s.kind==="event"?s.eventType==="ally"||s.eventType==="plaque"||s.eventType==="ward"?s.eventType:"beacon":"skull";o.lastKind!==`${s.kind}:${f}`&&(o.lastKind=`${s.kind}:${f}`,o.ico.innerHTML=L(f,12))}}updateActionButtons(e){const t=this.activeDailyRuleId||e.dailyRuleId||Oi(),a=t==="noDash"||t==="no_dash"||e.dash.maxCharges<=0,r=!a&&e.dash.charges>0,o=Math.max(0,e.dash.cooldownRemaining),s=Math.max(.1,e.dash.cooldownMax||4),d=a?0:r?1:Math.max(0,Math.min(1,1-o/s));this.dashRingEl.style.strokeDashoffset=(Di*(1-d)).toFixed(1),this.dashBtnEl.disabled=a||!r&&o>0,this.dashBtnEl.classList.toggle("daily-locked",a),a?(this.dashCdEl.style.display="flex",this.dashCdEl.textContent=this.t("ui.hud.dashLocked")):!r&&o>0?(this.dashCdEl.style.display="flex",this.dashCdEl.textContent=o.toFixed(1)):this.dashCdEl.style.display="none",!a&&e.dash.maxCharges>1?(this.dashChargeEl.style.display="flex",this.dashChargeEl.textContent=String(e.dash.charges)):this.dashChargeEl.style.display="none";const c=Math.max(0,Math.min(100,e.ultimate.gauge)),u=!!e.ultimate.ready,p=Math.max(0,e.ultimate.cooldownRemaining??0),g=Math.max(1,e.ultimate.cooldownMax??25),h=!u&&(p>0||c>=99);if(p>0&&!u){const f=Math.max(0,Math.min(1,1-p/g));this.ultRingEl.style.strokeDashoffset=(Lt*(1-f)).toFixed(1),this.ultSubEl.textContent=`${Math.ceil(p)}${this.t("ui.common.secUnit")}`}else h?(this.ultRingEl.style.strokeDashoffset=(Lt*.04).toFixed(1),this.ultSubEl.textContent=this.t("ui.hud.ultimateCooldown")):(this.ultRingEl.style.strokeDashoffset=(Lt*(1-c/100)).toFixed(1),this.ultSubEl.textContent=u?this.t("ui.hud.ultimateReady"):`${Math.floor(c)}%`);this.ultBtnEl.disabled=!u,this.ultBtnEl.classList.toggle("ready",u),this.ultBtnEl.classList.toggle("on-cooldown",h)}}function wo(i,e,t,a){if(a)return a;const r=e[i];if(r?.owner)return r.owner;if(r?.sect)return r.sect;const o=t&&Object.keys(t).length>0?t:se;for(const[s,d]of Object.entries(o))if(d.startSkill===i||d.sectSkill===i||d.ultimate===i||e[d.startSkill]?.evolve?.into===i)return s;for(const[s,d]of Object.entries(se))if(d.startSkill===i||d.sectSkill===i||d.ultimate===i)return s;return""}function ni(i,e,t,a,r,o){const s=wo(i,t,a,r),d=!!s,c=typeof o=="boolean"?o:!!(s&&e&&s===e),u=t[i];let p=50;typeof u?.ownSectBonus=="number"&&Number.isFinite(u.ownSectBonus)?p=u.ownSectBonus<=4?Math.round(u.ownSectBonus*100):Math.round(u.ownSectBonus):typeof u?.ownSectMult=="number"&&Number.isFinite(u.ownSectMult)&&u.ownSectMult>1&&(p=Math.round((u.ownSectMult-1)*100));const g=s&&a?.[s]||s&&se[s]||null;return{isOwnSect:c,isSectOwned:d,ownerId:s,ownerSectName:g?.sect??s,ownerColor:g?.color??"#f5c66c",basePowerPct:c?100+p:100,ownBonusPct:c?p:0}}function Ta(i,e,t){const a=ni(e,i,t.skills,t.characters);return{totalPct:a.basePowerPct,bonusPct:a.ownBonusPct}}const Hi="gupa_lu_confirm_picks_v1",ko=400,So=400;class $o{el;t;callbacks;currentOffer=null;characterId="huashan";sectColor="#e58aa5";equippedWeapons=[];equippedPassives=[];skillsData={};banishMode=!1;choosing=!1;rerolling=!1;flipEntrancePending=!1;lastSignature="";maxObservedRerolls=1;showRecommendations=!0;confirmTwoTap=!1;hpRatio=1;bossSoon=!1;focusedChoiceId=null;bubbleChoiceId=null;openedAtMs=0;longPressTimer=null;longPressTriggered=!1;recMap=new Map;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-lu-backdrop u1-lu-floating",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.setAttribute("aria-label","무공 선택"),document.addEventListener("click",a=>{if(!this.currentOffer||this.choosing||this.rerolling)return;const r=a.target;r&&(r.closest("[data-choice-id]")||r.closest('[data-ref="confirmBox"]')||r.closest('[data-ref="detailBubble"]')||r.closest("button")||(this.focusedChoiceId&&this.clearSelection(),this.bubbleChoiceId&&this.hideDetailBubble()))})}readPickCount(){try{const e=window.localStorage.getItem(Hi),t=e?Number.parseInt(e,10):0;return Number.isFinite(t)&&t>0?t:0}catch{return 0}}recordPick(){try{window.localStorage.setItem(Hi,String(this.readPickCount()+1))}catch{}}shouldShowFirst3Hint(){return this.readPickCount()<3&&!this.banishMode}isOpen(){return this.currentOffer!==null}getChoiceCount(){return this.currentOffer?.choices.length??0}canReroll(){return!!(this.currentOffer&&this.currentOffer.rerollsLeft>0)}isInputGuarded(){return performance.now()-this.openedAtMs<ko}clearLongPressTimer(){this.longPressTimer!==null&&(window.clearTimeout(this.longPressTimer),this.longPressTimer=null)}moveFocus(e){if(!this.currentOffer||this.choosing||this.rerolling)return;const t=this.currentOffer.choices;if(t.length===0)return;const a=t.findIndex(s=>s.id===this.focusedChoiceId),r=a<0?e>0?0:t.length-1:(a+e+t.length)%t.length,o=t[r].id;this.setFocusedChoice(o),this.showDetailBubble(o)}clearSelection(){const e=!!(this.focusedChoiceId||this.bubbleChoiceId);return this.focusedChoiceId=null,this.el.querySelectorAll("[data-choice-id]").forEach(t=>{t.classList.remove("is-focused"),t.setAttribute("aria-selected","false")}),this.syncConfirmBox(!1),this.hideDetailBubble(),e}confirmFocused(){if(!this.currentOffer||this.choosing||this.rerolling||!this.focusedChoiceId||this.isInputGuarded())return!1;const e=this.focusedChoiceId;return this.banishMode?this.commitBanish(e):(this.commitChoice(e),!0)}chooseByIndex(e){if(!this.currentOffer||this.choosing||this.rerolling)return!1;const t=this.currentOffer.choices[e];return t?!this.confirmTwoTap&&!this.banishMode?this.isInputGuarded()?!1:(this.setFocusedChoice(t.id),this.commitChoice(t.id),!0):this.focusedChoiceId!==t.id?(this.setFocusedChoice(t.id),this.showDetailBubble(t.id),!0):this.isInputGuarded()?!1:this.banishMode?this.commitBanish(t.id):(this.commitChoice(t.id),!0):!1}chooseRecommended(){return this.confirmFocused()}commitBanish(e){const t=this.callbacks.onBanish(e);return t&&(this.banishMode=!1,this.focusedChoiceId=null,this.bubbleChoiceId=null,this.lastSignature=""),t}commitChoice(e){if(this.choosing||this.rerolling)return;this.clearLongPressTimer(),this.hideDetailBubble(),this.recordPick();const t=this.el.querySelectorAll("[data-choice-id]");this.choosing=!0,t.forEach(a=>{a.dataset.choiceId===e?a.classList.add("absorbing"):a.classList.add("dimmed")}),window.setTimeout(()=>{this.choosing=!1,this.callbacks.onChoose(e)},180)}setFocusedChoice(e){if(!this.currentOffer)return;const t=e&&this.currentOffer.choices.some(r=>r.id===e)?e:null,a=this.focusedChoiceId!==t;this.focusedChoiceId=t,this.el.querySelectorAll("[data-choice-id]").forEach(r=>{const o=!!(t&&r.dataset.choiceId===t);r.classList.toggle("is-focused",o),r.setAttribute("aria-selected",o?"true":"false")}),(this.confirmTwoTap||this.banishMode)&&this.syncConfirmBox(a&&!!t)}triggerRerollWithFlip(){if(!this.currentOffer||this.choosing||this.rerolling||this.currentOffer.rerollsLeft<=0)return!1;if(this.hideDetailBubble(),wt().reduceMotion)return this.lastSignature="",this.callbacks.onReroll();this.rerolling=!0;const t=this.el.querySelectorAll(".u1-lu-vcard");return t.forEach(a=>{a.classList.remove("flip-in"),a.classList.add("flip-out")}),window.setTimeout(()=>{this.rerolling=!1,this.flipEntrancePending=!0,this.lastSignature="",this.callbacks.onReroll()||(this.flipEntrancePending=!1,t.forEach(r=>r.classList.remove("flip-out")))},175),!0}update(e,t,a,r,o,s,d){if(t&&(this.characterId=t),a&&(this.sectColor=a),r&&(this.equippedWeapons=r),o&&(this.equippedPassives=o),s&&(this.skillsData=s),d&&(typeof d.showRecommendations=="boolean"&&(this.showRecommendations=d.showRecommendations),typeof d.confirmTwoTap=="boolean"&&(this.confirmTwoTap=d.confirmTwoTap),typeof d.hpRatio=="number"&&Number.isFinite(d.hpRatio)&&(this.hpRatio=d.hpRatio),typeof d.bossSoon=="boolean"&&(this.bossSoon=d.bossSoon)),!e){document.documentElement.classList.remove("u1-lu-open"),this.currentOffer!==null&&(ne("levelup"),this.clearLongPressTimer(),this.currentOffer=null,this.banishMode=!1,this.choosing=!1,this.rerolling=!1,this.flipEntrancePending=!1,this.lastSignature="",this.focusedChoiceId=null,this.bubbleChoiceId=null,this.recMap.clear(),this.el.style.display="none",this.el.innerHTML="");return}const c=`${this.equippedWeapons.map(g=>`${g.id}${g.evolved?"E":""}`).join(",")}|${this.equippedPassives.map(g=>g.id).join(",")}`,u=`${e.offerId}:${e.newLevel}:${e.queuedCount}:${e.rerollsLeft}:${e.rerollsMax??""}:${e.banishesLeft}:${this.showRecommendations?1:0}:${this.confirmTwoTap?1:0}:${e.choices.map(g=>`${g.id}:${g.nextLevel}:${g.resonanceName??""}:${g.recommendScore??""}`).join(",")}:${this.banishMode?1:0}:${c}`;if(u===this.lastSignature)return;this.currentOffer?.offerId!==e.offerId?(this.openedAtMs=performance.now(),this.clearLongPressTimer(),this.longPressTriggered=!1,this.banishMode=!1,this.choosing=!1,this.rerolling=!1,this.focusedChoiceId=null,this.bubbleChoiceId=null,this.maxObservedRerolls=Math.max(1,e.rerollsMax??Math.max(1,e.rerollsLeft))):e.rerollsMax&&e.rerollsMax>this.maxObservedRerolls?this.maxObservedRerolls=e.rerollsMax:e.rerollsLeft>this.maxObservedRerolls&&(this.maxObservedRerolls=e.rerollsLeft),this.currentOffer=e,this.lastSignature=u,document.documentElement.classList.add("u1-lu-open"),this.el.style.display="flex",this.renderOffer(e),this.flipEntrancePending=!1}resolveSectSkillMeta(e){const t=ni(e.skillId,this.characterId,this.skillsData,void 0,e.sectOwnerId,e.isOwnSectSkill),a=e.kind==="sect"||this.skillsData[e.skillId]?.kind==="sect";if(!t.isSectOwned&&!a||!t.ownerId)return null;const r=typeof e.basePowerPct=="number"?Math.round(e.basePowerPct):t.basePowerPct;return{ownerId:t.ownerId,sectName:t.ownerSectName,sectColor:t.ownerColor||this.sectColor,isOwnSect:t.isOwnSect,basePowerPct:r}}resolveResonanceLabel(e){if(e.resonanceName&&e.resonanceName.trim())return e.resonanceName.trim();const t=this.skillsData[e.skillId];if(!t)return null;const a=new Set([...this.equippedWeapons.map(o=>o.id),...this.equippedPassives.map(o=>o.id)]),r=Array.isArray(t.resonances)?t.resonances:t.resonance&&typeof t.resonance=="object"?[t.resonance]:[];for(const o of r){const s=typeof o.with=="string"?o.with:typeof o.requires=="string"?o.requires:"",d=typeof o.name=="string"?o.name:"";if(d&&(!s||a.has(s)||s===this.characterId))return d}return null}buildPartnerLookup(){const e=new Map;for(const t of this.equippedWeapons){if(t.evolved)continue;const a=this.skillsData[t.id],r=a?.evolve?.needs;if(!r)continue;const o=a.evolve?.into?this.skillsData[a.evolve.into]:void 0;e.has(r)||e.set(r,{weaponId:t.id,weaponName:t.name||a.name||t.id,evoName:o?.name})}return{byPassiveId:e}}resolvePassivePartnerMatch(e,t){if(e.kind!=="passive")return null;const a=t.get(e.skillId);return a||(e.evolvesWeaponName?{weaponId:e.evolvesWeaponId??"",weaponName:e.evolvesWeaponName,evoName:e.evolveResultName}:null)}computeRecommendations(e,t){if(this.recMap.clear(),e.choices.length===0||!this.showRecommendations)return;const a=this.t,r=[];for(const s of e.choices){const d=this.resolveSectSkillMeta(s),c=this.resolvePassivePartnerMatch(s,t);if(typeof s.recommendScore=="number"&&Number.isFinite(s.recommendScore)){r.push({id:s.id,score:s.recommendScore,reason:s.recommendReason?.trim()||a("ui.levelup.rec.synergy"),explicitRec:s.recommended});continue}let u=50,p=a("ui.levelup.rec.upgrade");const g=/체력|회복|방어|보호|생명|불광|금종|흡수/.test(`${s.name} ${s.deltaText}`),h=/정예|마두|급소|치명|관통/.test(`${s.name} ${s.deltaText}`);s.isEvolutionAwaken?(u=100,p=a("ui.levelup.rec.evolve")):c!==null||s.canEvolve?(u=94,p=a("ui.levelup.rec.evolve")):this.hpRatio<.55&&g?(u=91,p=a("ui.levelup.rec.lowHp")):d?.isOwnSect?(u=88,p=a("ui.levelup.rec.ownSect")):this.bossSoon&&h?(u=85,p=a("ui.levelup.rec.bossSoon")):this.equippedWeapons.length<3&&s.isNew&&(s.kind==="weapon"||s.kind==="sect")?(u=82,p=a("ui.levelup.rec.needWeapon")):s.kind==="weapon"||s.kind==="sect"?u=73+Math.min(6,s.nextLevel):u=61+Math.min(5,s.nextLevel),s.recommended&&(u=Math.max(u,95)),r.push({id:s.id,score:u,reason:p,explicitRec:s.recommended})}r.sort((s,d)=>d.score-s.score);const o=r[0];o&&o.score>0&&this.recMap.set(o.id,{score:o.score,reason:o.reason})}resolveSkillShortLine(e){const t=`skill.${e.skillId}.short`,a=this.t(t);if(a&&a!==t&&!a.startsWith("skill."))return a.trim();const r=this.skillsData[e.skillId];if(typeof r?.short=="string"&&r.short.trim())return r.short.trim();const o=typeof r?.desc=="string"?r.desc:"",s=`${e.name} ${o} ${e.deltaText}`;return e.isEvolutionAwaken?"오의 각성":/회복|흡혈|치유|체력/.test(s)?"체력·생존":/기절|빙결|둔화|밀쳐/.test(s)?"제압·둔화":/출혈|매화흔/.test(s)?"출혈·폭발":/관통|직선|검기/.test(s)?"관통 검기":/회전|주위|호위|검진/.test(s)?"호위 회전":/번개|낙뢰|폭풍|광역/.test(s)?"광역 타격":/공격 속도|공속|재사용/.test(s)?"공속 강화":/이동 속도|신법|경공/.test(s)?"이속 강화":/치명/.test(s)?"치명 강화":/범위|반경/.test(s)?"범위 확대":e.kind==="passive"?"내공 보강":"광역 베기"}resolveKeyChangeLine(e,t){const a=Math.max(0,e.nextLevel-1),r=t.choices.length===2||e.id.includes("branch")||e.id.includes("_lv3_")||e.id.includes("_lv6_")||e.name.includes("갈래");if(e.isEvolutionAwaken)return{cls:"sum-lv-evolve",text:"오의 각성"};if(r){const c=Sa(e.deltaText).statRows[0],u=c?`${c.label} ${c.value.replace(/\s*→\s*/g,"→")}`:"변초 갈래";return{cls:"sum-lv-branch",text:u.length<=13?u:"변초 갈래"}}if(e.isNew||a<=0)return{cls:"sum-lv-new",text:e.kind==="passive"?"새 심법":"새 무공"};const s=Sa(e.deltaText).statRows[0];if(s){const d=s.value.replace(/\s*→\s*/g,"→"),u=`${s.label.replace("재사용 대기","대기").replace("공격 속도","공속").replace("이동 속도","이속").replace("치명타 확률","치명").replace("마두 추가 피해","마두").replace("마두 피해","마두").replace("공격 피해","피해").replace("받는 피해","취약")} ${d}`;if(u.length<=10)return{cls:"sum-lv-upgrade",text:u}}return{cls:"sum-lv-upgrade",text:`Lv${a}→${e.nextLevel}`}}renderInlinePowerLine(e,t,a){if(!(!!t||!!(e.powerBreakdown&&e.powerBreakdown.length>0)||typeof e.powerTotalPct=="number"||e.kind==="weapon"||e.kind==="evolution"))return"";const o=[];if(e.powerBreakdown&&e.powerBreakdown.length>0)for(const c of e.powerBreakdown)Number.isFinite(c.pct)&&c.pct!==0&&o.push({label:c.label,pct:Math.round(c.pct)});else{const c=t?t.basePowerPct:Math.round(e.basePowerPct??100);o.push({label:t?.isOwnSect?"본문":"기본",pct:c}),typeof e.trainingBonusPct=="number"&&e.trainingBonusPct>0&&o.push({label:"수련",pct:Math.round(e.trainingBonusPct)}),typeof e.resonanceBonusPct=="number"&&e.resonanceBonusPct>0?o.push({label:"공명",pct:Math.round(e.resonanceBonusPct)}):a&&o.push({label:"공명",pct:10})}const s=typeof e.powerTotalPct=="number"?Math.round(e.powerTotalPct):o.reduce((c,u)=>c+u.pct,0),d=o.length>1?` = ${o.map((c,u)=>u===0?`${n(c.label)} ${c.pct}%`:`+ ${n(c.label)} ${c.pct}%`).join(" ")}`:t?.isOwnSect?" (본문 +50%)":"";return`<div class="u1-lu-bubble-pwr ${t?.isOwnSect?"own":""} u1-tabular-num"><strong>위력 ${s}%</strong><span>${d}</span></div>`}renderOffer(e){const t=this.t,a=this.buildPartnerLookup(),{byPassiveId:r}=a;this.computeRecommendations(e,r),this.focusedChoiceId&&!e.choices.some(g=>g.id===this.focusedChoiceId)&&(this.focusedChoiceId=null);const o=e.choices.length===2?"count-2":e.choices.length>=4?"count-4":"count-3",s=e.choices.map((g,h)=>this.renderMinimalCard(g,h,e)).join(""),d=this.banishMode?`<div class="u1-lu-mini-context banish">${n(t("ui.levelup.banishActiveHint"))}</div>`:e.isChest?`<div class="u1-lu-mini-context chest">${L("chest",13)}<span>${n(t("ui.levelup.chestTitle"))}</span></div>`:e.choices.length===2?'<div class="u1-lu-mini-context branch"><span>변초 갈래 선택</span></div>':e.queuedCount>0?`<div class="u1-lu-mini-context queue"><span>${n(t("ui.levelup.queueMore",{count:e.queuedCount}))}</span></div>`:"",c=Math.max(1,Math.min(3,e.rerollCap??Math.max(this.maxObservedRerolls,e.rerollsLeft))),u=Array.from({length:c},(g,h)=>`<span class="u1-lu-orb-dot ${h<e.rerollsLeft?"filled":""}"></span>`).join(""),p=this.shouldShowFirst3Hint()?'<div class="u1-lu-hold-hint" data-ref="holdHint">길게 눌러 자세히</div>':"";this.el.innerHTML=`
      <div class="u1-lu-float-cluster" data-ref="floatCluster">
        <div class="u1-lu-detail-bubble is-hidden" data-ref="detailBubble" role="tooltip"></div>
        ${d}
        <div class="u1-lu-cards-row u1-lu-min-row ${o}" role="listbox" aria-label="무공 고르기">
          ${s}
        </div>
        ${p}
        <div class="u1-lu-confirm-box is-hidden" data-ref="confirmBox" aria-live="polite"></div>
        <div class="u1-lu-round-tools" aria-label="새로고침과 제외">
          <button type="button" class="u1-lu-round-btn ${e.rerollsLeft<=0?"depleted":""}" data-action="reroll" ${e.rerollsLeft<=0?"disabled":""} aria-label="새로고침 남은 횟수 ${e.rerollsLeft}" title="새로고침 (R)">
            ${L("reroll",16)}
            <span class="u1-lu-round-badge u1-tabular-num">${e.rerollsLeft}</span>
            <span class="u1-lu-round-orbs" aria-hidden="true">${u}</span>
          </button>
          <button type="button" class="u1-lu-round-btn ${this.banishMode?"active-banish":""} ${e.banishesLeft<=0?"depleted":""}" data-action="toggle-banish" ${e.banishesLeft<=0?"disabled":""} aria-label="제외 남은 횟수 ${e.banishesLeft}" title="제외">
            ${L("banish",16)}
            <span class="u1-lu-round-badge u1-tabular-num">${e.banishesLeft}</span>
          </button>
        </div>
      </div>
    `,Xe(this.el),this.syncConfirmBox(!1),this.bindEvents()}renderMinimalCard(e,t,a){const r=this.resolveSectSkillMeta(e),o=this.banishMode?void 0:this.recMap.get(e.id),s=e.id===this.focusedChoiceId,d=!!r?.isOwnSect;let c="grade-upgrade";e.isEvolutionAwaken?c="grade-evolve":d?c="grade-own-sect":e.isNew&&(c="grade-new");const u=["u1-lu-vcard","u1-lu-min-card",c];d&&u.push("is-own-sect"),o&&u.push("is-recommended"),s&&u.push("is-focused"),this.flipEntrancePending&&u.push("flip-in"),this.banishMode&&e.canBanish!==!1&&u.push("banish-mode");const g=(a.choices.length-1)/2,h=Math.round((g-t)*90);let x=`animation-delay:${this.flipEntrancePending?t*25:t*40}ms;--absorb-x:${h}px`;r&&(x+=`;--card-sect-color:${n(r.sectColor)};--card-sect-glow:${ut(r.sectColor,.32)}`);const v=this.resolveSkillShortLine(e),k=this.resolveKeyChangeLine(e,a),b=[];return o&&b.push('<span class="u1-lu-min-tag rec">추천</span>'),d&&b.push('<span class="u1-lu-min-tag own">본문</span>'),`
      <button
        type="button"
        class="${u.join(" ")}"
        style="${x}"
        data-choice-id="${n(e.id)}"
        data-idx="${t}"
        role="option"
        aria-selected="${s?"true":"false"}"
      >
        <kbd class="u1-key-cap u1-lu-keycap-corner" aria-hidden="true">${t+1}</kbd>
        ${b.length>0?`<div class="u1-lu-min-tags">${b.join("")}</div>`:""}
        <div class="u1-lu-orb-top">${ue(e.icon,46)}</div>
        <div class="u1-lu-name">${n(e.name)}</div>
        <div class="u1-lu-sum-short">${n(v)}</div>
        <div class="u1-lu-sum-lv ${k.cls} u1-tabular-num u1-nowrap">${n(k.text)}</div>
      </button>
    `}showDetailBubble(e){const t=this.currentOffer,a=this.el.querySelector('[data-ref="detailBubble"]'),r=this.el.querySelector('[data-ref="floatCluster"]'),o=this.el.querySelector(`[data-choice-id="${e}"]`);if(!t||!a||!r||!o)return;const s=t.choices.find(T=>T.id===e);if(!s)return;this.bubbleChoiceId=e;const d=this.resolveSectSkillMeta(s),c=this.resolveResonanceLabel(s),u=Math.max(0,s.nextLevel-1),p=s.isEvolutionAwaken?"오의 각성":s.isNew||u<=0?`신규 · Lv ${s.nextLevel}`:`Lv ${u} → ${s.nextLevel}`,g=this.skillsData[s.skillId]?.desc??"",h=Sa(s.deltaText),f=h.descText||g||"",x=this.renderInlinePowerLine(s,d,c),v=h.statRows.length>0?`<div class="u1-lu-bubble-stats">${h.statRows.slice(0,3).map(T=>`<span class="u1-lu-bubble-stat"><span>${n(T.label)}</span><strong class="u1-tabular-num">${n(T.value)}</strong></span>`).join("")}</div>`:"",k=d?`<span class="u1-lu-bubble-sect ${d.isOwnSect?"own":""}">${n(d.sectName)}${d.isOwnSect?" · 본문 +50%":""}</span>`:"";a.innerHTML=`
      <div class="u1-lu-bubble-head">
        <strong>${n(s.name)}</strong>
        <span class="u1-lu-lv-pill u1-tabular-num u1-nowrap">${n(p)}</span>
        ${k}
      </div>
      ${f?`<div class="u1-lu-bubble-desc">${ra(f,22)}</div>`:""}
      ${x}
      ${v}
    `,a.classList.remove("is-hidden");const b=r.getBoundingClientRect(),A=o.getBoundingClientRect(),$=b.width>0?Math.max(16,Math.min(84,(A.left+A.width/2-b.left)/b.width*100)):50;a.style.setProperty("--u1-bubble-arrow-x",`${$.toFixed(1)}%`)}hideDetailBubble(){this.bubbleChoiceId=null;const e=this.el.querySelector('[data-ref="detailBubble"]');e&&(e.classList.add("is-hidden"),e.innerHTML="")}syncConfirmBox(e){const t=this.currentOffer,a=this.el.querySelector('[data-ref="confirmBox"]');if(!t||!a)return;const o=(this.confirmTwoTap||this.banishMode)&&!!this.focusedChoiceId?t.choices.find(g=>g.id===this.focusedChoiceId)??null:null;if(!o){a.classList.add("is-hidden"),a.innerHTML="";return}const s=rn(o.name),d=o.name.length<=10?"u1-lu-confirm-name u1-nowrap":"u1-lu-confirm-name",c=this.banishMode?`<span class="${d}">「${n(o.name)}」</span>${s} 제외하시겠습니까?`:`<span class="${d}">「${n(o.name)}」</span>${s} 익히시겠습니까?`,u=this.banishMode?"제외한다":"익힌다",p=this.banishMode?"u1-btn-danger":"u1-btn-cta";a.classList.remove("is-hidden"),a.innerHTML=`
      <div class="u1-lu-confirm-q">${c}</div>
      <div class="u1-lu-confirm-actions">
        <button type="button" class="u1-btn ${p} u1-lu-confirm-yes ${e?"pop-in":""}" data-action="confirm-choice" data-ref="confirmChoiceBtn">
          <span data-ref="confirmChoiceLabel">${n(u)}</span>
        </button>
        <button type="button" class="u1-btn u1-btn-glass u1-lu-confirm-no" data-action="cancel-choice">
          <span>다시 고르기</span>
        </button>
      </div>
    `,a.querySelector('[data-action="confirm-choice"]')?.addEventListener("click",()=>{this.confirmFocused()}),a.querySelector('[data-action="cancel-choice"]')?.addEventListener("click",()=>{this.clearSelection()})}bindEvents(){this.el.querySelectorAll("[data-choice-id]").forEach(t=>{const a=t.dataset.choiceId;if(!a)return;t.addEventListener("pointerenter",o=>{(o.pointerType==="mouse"||o.pointerType==="")&&(t.classList.add("is-hovered"),this.showDetailBubble(a))}),t.addEventListener("pointerleave",o=>{(o.pointerType==="mouse"||o.pointerType==="")&&(t.classList.remove("is-hovered"),this.bubbleChoiceId===a&&this.hideDetailBubble())}),t.addEventListener("pointerdown",o=>{o.pointerType!=="mouse"&&(this.clearLongPressTimer(),this.longPressTriggered=!1,this.longPressTimer=window.setTimeout(()=>{this.longPressTimer=null,this.longPressTriggered=!0,this.showDetailBubble(a)},So))});const r=o=>{o.pointerType!=="mouse"&&(this.clearLongPressTimer(),this.longPressTriggered&&this.hideDetailBubble())};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("contextmenu",o=>o.preventDefault()),t.addEventListener("click",o=>{if(this.longPressTriggered){this.longPressTriggered=!1,o.preventDefault(),o.stopPropagation();return}if(!(this.choosing||this.rerolling||this.isInputGuarded())){if(!this.confirmTwoTap&&!this.banishMode){this.setFocusedChoice(a),this.commitChoice(a);return}if(this.focusedChoiceId!==a){this.setFocusedChoice(a),this.showDetailBubble(a);return}if(this.banishMode){this.commitBanish(a);return}this.commitChoice(a)}})}),this.el.querySelectorAll('[data-action="reroll"]').forEach(t=>{t.addEventListener("click",()=>{this.isInputGuarded()||this.triggerRerollWithFlip()})}),this.el.querySelectorAll('[data-action="toggle-banish"]').forEach(t=>{t.addEventListener("click",()=>{this.choosing||this.rerolling||this.isInputGuarded()||!this.currentOffer||this.currentOffer.banishesLeft<=0||(this.banishMode=!this.banishMode,this.focusedChoiceId=null,this.hideDetailBubble(),this.lastSignature="",this.renderOffer(this.currentOffer))})})}}const Mo=`
  <svg class="u1-google-g-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
    <path fill="#34A853" d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"/>
    <path fill="#FBBC05" d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"/>
    <path fill="#EA4335" d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
  </svg>
`;function Eo(){try{const i=new URLSearchParams(window.location.search);return i.get("login")==="1"||i.get("login")==="true"||i.get("login")==="nickname"}catch{return!1}}function Co(){try{return new URLSearchParams(window.location.search).get("login")==="nickname"}catch{return!1}}function _i(){try{const i=new URLSearchParams(window.location.search);if(i.get("login")==="1"||i.get("login")==="true"||i.get("login")==="nickname")return!1;const e=["char","stage","bot","t","god","rule","perf","stacktest","screen","splash","ranking"];for(const t of e)if(i.has(t))return!0;return!1}catch{return!1}}class Lo{el;auth;t;callbacks;openState=!1;step="choose";pendingGoogleNick=!1;googleBusy=!1;inlineMsg="";nicknameDraft="";nicknameError="";isComposing=!1;vvHandler=null;constructor(e,t,a){this.auth=e,this.t=t,this.callbacks=a,this.el=document.createElement("div"),this.el.className="u1-login-backdrop",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.setAttribute("aria-label",t("ui.auth.heading"))}isOpenModal(){return this.openState}open(e="choose"){this.openState=!0,this.step=e,this.inlineMsg="",this.nicknameError="";const t=this.auth.getSession().displayName;this.nicknameDraft=t&&t.trim()?t.trim():Qe(),this.el.style.display="flex",this.attachVisualViewport(),this.render()}close(){this.openState&&(this.openState=!1,this.step="choose",this.inlineMsg="",this.nicknameError="",this.detachVisualViewport(),this.el.classList.remove("kb-open"),this.el.style.removeProperty("--u1-kb-pad"),this.el.style.display="none",this.el.innerHTML="")}attachVisualViewport(){this.detachVisualViewport();const e=window.visualViewport;if(!e)return;const t=()=>{if(!this.openState)return;const a=Math.max(0,window.innerHeight-e.height-e.offsetTop);a>80?(this.el.classList.add("kb-open"),this.el.style.setProperty("--u1-kb-pad",`${Math.round(a+16)}px`)):(this.el.classList.remove("kb-open"),this.el.style.removeProperty("--u1-kb-pad"))};this.vvHandler=t,e.addEventListener("resize",t),e.addEventListener("scroll",t)}detachVisualViewport(){const e=window.visualViewport;e&&this.vvHandler&&(e.removeEventListener("resize",this.vvHandler),e.removeEventListener("scroll",this.vvHandler)),this.vvHandler=null}render(){this.step==="privacy"?this.renderPrivacyStep():this.step==="nickname"?this.renderNicknameStep():this.renderChooseStep()}renderPrivacyStep(){const e=this.t;this.el.innerHTML=`
      <div class="u1-login-card u1-privacy-card">
        <div class="u1-login-head">
          <div class="u1-login-seal">${n(e("ui.game.sealText"))}</div>
          <h2 class="u1-login-title">${n(e("ui.auth.privacyTitle"))}</h2>
        </div>

        <div class="u1-privacy-list">
          <div class="u1-privacy-item">
            <strong>${n(e("ui.auth.privacySavedTitle"))}</strong>
            <p>${n(e("ui.auth.privacySavedBody"))}</p>
          </div>
          <div class="u1-privacy-item">
            <strong>${n(e("ui.auth.privacyNotSavedTitle"))}</strong>
            <p>${n(e("ui.auth.privacyNotSavedBody"))}</p>
          </div>
          <div class="u1-privacy-item">
            <strong>${n(e("ui.auth.privacyDeleteTitle"))}</strong>
            <p>${n(e("ui.auth.privacyDeleteBody"))}</p>
          </div>
        </div>

        <button type="button" class="u1-btn u1-btn-glass" style="width:100%" data-action="privacy-back">
          <span>${n(e("ui.common.confirm"))}</span>
        </button>
      </div>
    `,this.el.querySelector('[data-action="privacy-back"]')?.addEventListener("click",()=>{this.step="choose",this.render()})}renderChooseStep(){const e=this.t,a=this.auth.getConfig().serverLabel||e("ui.auth.serverLabel");this.el.innerHTML=`
      <div class="u1-login-card">
        <div class="u1-login-head">
          <div class="u1-login-seal">${n(e("ui.game.sealText"))}</div>
          <h2 class="u1-login-title">${n(e("ui.auth.heading"))}</h2>
          <p class="u1-login-sub">${n(e("ui.auth.sub"))}</p>
        </div>

        <div class="u1-login-actions">
          <button type="button" class="u1-google-signin-btn ${this.googleBusy?"is-busy":""}" data-action="google" ${this.googleBusy?"disabled":""}>
            ${Mo}
            <span class="u1-google-signin-label">${n(this.googleBusy?e("ui.auth.signingIn"):e("ui.auth.googleBtn"))}</span>
          </button>

          <button type="button" class="u1-btn u1-btn-cta u1-guest-signin-btn" data-action="guest" ${this.googleBusy?"disabled":""}>
            <span>${n(e("ui.auth.guestBtn"))}</span>
          </button>
        </div>

        ${this.inlineMsg?`<div class="u1-login-inline-msg" role="status" aria-live="polite">${n(this.inlineMsg)}</div>`:""}

        <div class="u1-login-server-box" role="note">
          <span class="u1-test-server-badge">${n(a)}</span>
          <p class="u1-login-server-note">${n(e("ui.auth.testNotice"))}</p>
        </div>

        <button type="button" class="u1-login-privacy-link" data-action="open-privacy">
          ${n(e("ui.auth.privacyLink"))}
        </button>
      </div>
    `,this.el.querySelector('[data-action="google"]')?.addEventListener("click",()=>{if(this.googleBusy)return;this.googleBusy=!0,this.inlineMsg="",this.render();let r=!1,o=null;const s=()=>{window.removeEventListener("focus",c),o!==null&&(window.clearTimeout(o),o=null),window.clearTimeout(u)},d=p=>{r||(r=!0,s(),this.googleBusy=!1,this.openState&&(this.inlineMsg=p,this.render(),this.callbacks.onNotice(p)))},c=()=>{r||!this.googleBusy||(o!==null&&window.clearTimeout(o),o=window.setTimeout(()=>{d(e("ui.auth.errCancelled"))},2200))},u=window.setTimeout(()=>{d(e("ui.auth.errCancelled"))},15e3);window.addEventListener("focus",c),Promise.resolve().then(()=>this.auth.signInGoogle()).then(p=>{if(r||(r=!0,s(),this.googleBusy=!1,!this.openState))return;if(p.ok){!!(p.hasNickname??p.session.hasNickname)&&!!p.session.displayName&&!/^무명객\d{4}$/.test(p.session.displayName)?(this.close(),this.callbacks.onEnteredAsGuest(p.session.displayName)):(this.pendingGoogleNick=!0,this.step="nickname",this.nicknameError="",this.nicknameDraft=p.session.displayName||Qe(),this.render());return}const g=p.code==="CANCELLED"?e("ui.auth.errCancelled"):p.code==="POPUP_BLOCKED"?e("ui.auth.errPopupBlocked"):p.message||e("ui.auth.errRetry");this.inlineMsg=g,this.render(),this.callbacks.onNotice(g)}).catch(p=>{const g=typeof p?.code=="string"?String(p.code):"",h=g.includes("popup-blocked")?e("ui.auth.errPopupBlocked"):g.includes("popup-closed")||g.includes("cancelled")?e("ui.auth.errCancelled"):e("ui.auth.errRetry");d(h)})}),this.el.querySelector('[data-action="guest"]')?.addEventListener("click",()=>{this.googleBusy||(this.pendingGoogleNick=!1,this.step="nickname",this.nicknameError="",this.nicknameDraft.trim()||(this.nicknameDraft=Qe()),this.render())}),this.el.querySelector('[data-action="open-privacy"]')?.addEventListener("click",()=>{this.step="privacy",this.render()})}renderNicknameStep(){const e=this.t,a=this.auth.getConfig().serverLabel||e("ui.auth.serverLabel"),r=Bt(this.nicknameDraft);this.el.innerHTML=`
      <div class="u1-login-card u1-nick-card">
        <div class="u1-login-head">
          <div class="u1-login-seal">${n(e("ui.game.sealText"))}</div>
          <h2 class="u1-login-title">${n(e("ui.nickname.heading"))}</h2>
          <p class="u1-login-sub">${n(e("ui.nickname.sub"))}</p>
        </div>

        <form class="u1-nick-form" data-ref="nickForm" novalidate>
          <div class="u1-nick-input-row">
            <input
              type="text"
              class="u1-nick-input"
              data-ref="nickInput"
              value="${n(this.nicknameDraft)}"
              placeholder="${n(e("ui.nickname.placeholder"))}"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              inputmode="text"
              enterkeyhint="done"
              aria-label="${n(e("ui.nickname.label"))}"
            />
            <button type="button" class="u1-btn u1-btn-glass u1-nick-random-btn" data-action="random-nick">
              <span>${n(e("ui.nickname.randomBtn"))}</span>
            </button>
          </div>

          <div class="u1-nick-meta-row">
            <span class="u1-nick-hint">${n(e("ui.nickname.ruleHint"))}</span>
            <span class="u1-nick-count ${r>Ne?"over":""}" data-ref="nickCount">${r} / ${Ne}자</span>
          </div>

          <div class="u1-nick-error" data-ref="nickError" role="alert" aria-live="polite" style="display:${this.nicknameError?"block":"none"}">
            ${n(this.nicknameError)}
          </div>

          <div class="u1-nick-btn-row">
            <button type="button" class="u1-btn u1-btn-glass u1-nick-back-btn" data-action="back-choose">
              <span>${n(e("ui.common.back"))}</span>
            </button>
            <button type="submit" class="u1-btn u1-btn-cta u1-nick-confirm-btn" data-action="confirm-nick">
              <span>${n(e("ui.nickname.confirmStart"))}</span>
            </button>
          </div>
        </form>

        <div class="u1-login-server-box" role="note">
          <span class="u1-test-server-badge">${n(a)}</span>
          <p class="u1-login-server-note">${n(e("ui.nickname.laterHint"))}</p>
        </div>
      </div>
    `;const o=this.el.querySelector('[data-ref="nickInput"]'),s=this.el.querySelector('[data-ref="nickCount"]'),d=this.el.querySelector('[data-ref="nickError"]'),c=this.el.querySelector('[data-ref="nickForm"]'),u=this.el.querySelector('[data-action="confirm-nick"]'),p=(g,h)=>{this.nicknameDraft=g;const f=Bt(g);s&&(s.textContent=`${f} / ${Ne}자`,s.classList.toggle("over",f>Ne)),d&&this.nicknameError&&Fe(g).valid&&(this.nicknameError="",d.textContent="",d.style.display="none")};o&&(o.addEventListener("compositionstart",()=>{this.isComposing=!0}),o.addEventListener("compositionend",()=>{this.isComposing=!1,p(o.value)}),o.addEventListener("input",()=>{p(o.value)}),o.addEventListener("focus",()=>{window.setTimeout(()=>{u?.scrollIntoView({behavior:"smooth",block:"nearest"})},180)})),this.el.querySelector('[data-action="random-nick"]')?.addEventListener("click",()=>{const g=Ji(this.nicknameDraft);this.nicknameDraft=g,this.nicknameError="",o&&(o.value=g,p(g)),d&&(d.textContent="",d.style.display="none")}),this.el.querySelector('[data-action="back-choose"]')?.addEventListener("click",()=>{this.step="choose",this.nicknameError="",this.render()}),c?.addEventListener("submit",g=>{if(g.preventDefault(),this.isComposing)return;const h=o?o.value:this.nicknameDraft,f=Fe(h);if(!f.valid||!f.cleaned){this.nicknameError=f.error||e("ui.nickname.invalidFallback"),d&&(d.textContent=this.nicknameError,d.style.display="block"),o?.focus();return}const x=f.cleaned;this.auth.checkNicknameAvailability(x).then(v=>{if(!v.available){this.nicknameError=v.reason||e("ui.nickname.duplicateError"),d&&(d.textContent=this.nicknameError,d.style.display="block");return}this.pendingGoogleNick?this.auth.setNickname(x).then(k=>{k.ok&&(this.pendingGoogleNick=!1,this.close(),this.callbacks.onEnteredAsGuest(k.nickname||x))}):this.auth.signInGuest(x).then(k=>{k.ok&&(this.close(),this.callbacks.onEnteredAsGuest(k.session.displayName))})})})}}class To{el;t;onClose;openState=!1;activeCharId="huashan";lastSave=null;lastData=null;constructor(e,t){this.t=e,this.onClose=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="43",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",a=>{a.target===this.el&&this.onClose()})}isOpenModal(){return this.openState}open(e,t,a){this.openState=!0,this.lastSave=e,this.lastData=t,this.activeCharId=a||e.selectedCharacterId||"huashan",this.el.style.display="flex",this.render()}close(){this.openState&&(this.openState=!1,this.el.style.display="none",this.el.innerHTML="")}render(){if(!this.lastSave||!this.lastData)return;const e=this.lastSave,t=this.lastData,a=this.t,r=Za(t.meta),o=gt(t.characters),s=o.find(S=>S.id===this.activeCharId)??o[0],d=qe(e,s.id,s),c=e.characterMastery[s.id]??{kills:0,survivalSec:0,runs:0,clears:0,score:0},u=dt(c.score,t.meta),p=Math.max(0,r.findIndex(S=>S.id===u.id)),g=p<r.length-1?r[p+1]:null,h=a(u.nameKey)||u.fallbackName,f=g?Math.max(0,Math.min(100,Math.round((c.score-u.reqScore)/Math.max(1,g.reqScore-u.reqScore)*100))):100,x=s.color,v=ut(x,.36),k=yt(x),b=S=>t.skills[S]?.name||Ze[S]||S,A=o.map(S=>{const y=e.characterMastery[S.id],C=dt(y?.score??0,t.meta),z=a(C.nameKey)||C.fallbackName,N=S.id===s.id,O=qe(e,S.id,S);return`
          <button
            type="button"
            class="u1-mastery-sect-chip ${N?"active":""} ${O?"":"locked"}"
            data-mastery-char="${n(S.id)}"
            style="--chip-color:${n(S.color)}"
          >
            <div class="u1-mastery-chip-avatar">${de(S.id,S.color,S.secondaryColor,"avatar",S.name,!O)}</div>
            <div class="u1-mastery-chip-sect">${n(S.sect.replace(/파$|사$/,""))}</div>
            <div class="u1-mastery-chip-rank">${n(z)}</div>
          </button>
        `}).join(""),$=r.map((S,y)=>{const C=a(S.nameKey)||S.fallbackName;return`
          <div class="u1-rank-step ${y<=p?"reached":""} ${y===p?"current":""}">
            <span class="u1-rank-dot"></span>
            <span class="u1-rank-lbl">${n(C)}</span>
          </div>
        `}).join(""),T=r.map((S,y)=>{const C=a(S.nameKey)||S.fallbackName,z=s.masteryTraits?.[S.id],N=y===0,O=y===p,I=y<=p,P=Math.max(0,S.reqScore-c.score),D=zt(z?.name||(N?`${s.sect} 입문`:`${C} 비전 특성`)),G=zt(z?.desc||(N?`시작 무공 ${b(s.startSkill)} · 절기 ${b(s.sectSkill)} · 절초 ${b(s.ultimate)}`:"문파 숙련이 쌓이면 고유 효과가 열린다.")),w=S.reqScore<=0?"기본 경지":`필요 숙련 ${F(S.reqScore)}점`,M=O?'<span class="u1-path-pill u1-trait-now-pill">현재 위치</span>':I?`<span class="u1-path-pill cleared">${n(a("ui.mastery.traitOpen"))}</span>`:`<span class="u1-path-pill">${n(`${F(P)}점 남음`)}</span>`;return`
          <div class="u1-trait-card ${I?"unlocked":"locked"} ${O?"current":""}" data-rank-id="${n(S.id)}">
            <div class="u1-trait-head">
              <span class="u1-trait-rank-pill ${I?"unlocked":""} ${O?"current":""}">${y+1}단 · ${n(C)}</span>
              <span class="u1-trait-name">${n(D)}</span>
              ${M}
            </div>
            <div class="u1-trait-desc">${n(G)}</div>
            <div class="u1-trait-req">${n(w)}</div>
          </div>
        `}).join(""),q=g?`${F(c.score)} / ${F(g.reqScore)}점 · ${a(g.nameKey)||g.fallbackName}까지`:`${F(c.score)}점 · 최고 경지 달성`;this.el.innerHTML=`
      <div
        class="u1-sheet-panel u1-hub-sheet"
        style="--sect-color:${n(x)};--sect-glow:${v};--sect-contrast:${k}"
      >
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div>
            <div class="u1-sheet-title">${n(a("ui.mastery.title"))}</div>
            <div class="u1-sheet-sub">${n(a("ui.mastery.sub"))}</div>
          </div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${n(a("ui.common.close"))}">
            ${L("close",18)}
          </button>
        </div>

        <div class="u1-mastery-strip">${A}</div>

        <div class="u1-sheet-body">
          <section class="u1-mastery-hero-card">
            <div style="display:flex;align-items:center;gap:12px">
              <div style="width:54px;height:54px;flex-shrink:0">
                ${de(s.id,s.color,s.secondaryColor,"avatar",s.name,!d)}
              </div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;gap:7px">
                  <span style="font-size:18px;font-weight:800;color:#fff">${n(s.sect)} ${n(s.name)}</span>
                  <span class="u1-path-pill cleared">${n(h)}</span>
                </div>
                <div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px">
                  출전 ${F(c.runs)}회 · 수호 ${F(c.clears)}회 · 처치 ${F(c.kills)} · 누적 ${le(c.survivalSec)}
                </div>
              </div>
            </div>

            <div class="u1-rank-ladder">${$}</div>

            <div class="u1-unlock-row" style="margin-top:6px">
              <div class="u1-unlock-row-head">
                <span>${n(q)}</span>
                <span class="u1-unlock-meta">${f}%</span>
              </div>
              <div class="u1-unlock-track">
                <div class="u1-unlock-fill" style="width:${f}%"></div>
              </div>
            </div>
          </section>

          <div class="u1-section-label">${n(a("ui.mastery.traitsTitle"))} (${r.length}단)</div>
          <div class="u1-trait-list">${T}</div>
        </div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${n(a("ui.common.close"))}</span>
          </button>
        </div>
      </div>
    `,ze(this.el),this.el.querySelectorAll('[data-action="close"]').forEach(S=>{S.addEventListener("click",()=>this.onClose())}),this.el.querySelectorAll("[data-mastery-char]").forEach(S=>{S.addEventListener("click",()=>{const y=S.dataset.masteryChar;y&&y!==this.activeCharId&&(this.activeCharId=y,this.render())})})}}const Ao=4e3;class Ro{el;t;callbacks;activeTip=null;leftHandMode=!1;keyboardMode=!0;autoHideTimer=null;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-coach-layer",this.el.style.display="none"}setLeftHandMode(e){this.leftHandMode=e,this.activeTip&&this.render(this.activeTip)}setKeyboardMode(e){this.keyboardMode!==e&&(this.keyboardMode=e,this.activeTip&&this.render(this.activeTip))}getActiveTip(){return this.activeTip}maybeShow(e,t){return t.dismissedAll||t.seenTips.includes(e)||this.activeTip===e?!1:(this.clearTimer(),this.activeTip=e,this.el.style.display="block",this.render(e),this.autoHideTimer=window.setTimeout(()=>{const a=this.activeTip;this.hide(),a&&this.callbacks.onDismissTip(a)},Ao),!0)}dismissIfActive(e,t=!1){this.activeTip===e&&(this.hide(),t&&this.callbacks.onDismissTip(e))}hide(){this.clearTimer(),this.activeTip&&(this.activeTip=null,this.el.style.display="none",this.el.innerHTML="")}clearTimer(){this.autoHideTimer!==null&&(window.clearTimeout(this.autoHideTimer),this.autoHideTimer=null)}render(e){const t=this.t,a=this.leftHandMode?"beside-left":"beside-right";let r=this.keyboardMode?t("ui.tip.dash.kbd"):t("ui.tip.dash.touch"),o=`${a} tip-dash`;e==="ultimate"?(r=this.keyboardMode?t("ui.tip.ultimate.kbd"):t("ui.tip.ultimate.touch"),o=`${a} tip-ultimate`):e==="chest"?(r=t("ui.tip.chest.short"),o="pos-bottom-edge tip-chest"):e==="levelUp"?(r=t("ui.tip.levelUp.short"),o="pos-levelup-mini tip-levelUp"):e==="qiGauge"?(r=t("ui.tip.qiGauge.short"),o="pos-bottom-edge tip-qi"):e==="bossPatternAim"&&(r=t("ui.tip.bossPatternAim"),o="tip-boss-aim"),this.el.innerHTML=`
      <div class="u1-coach-mini ${o}" role="status" aria-live="polite" data-tip-id="${e}">
        <span class="u1-coach-mini-text">${n(r)}</span>
        <button type="button" class="u1-coach-mini-close" data-action="ok" aria-label="${n(t("ui.common.close"))}">✕</button>
      </div>
    `,this.el.querySelector('[data-action="ok"]')?.addEventListener("click",()=>{const s=this.activeTip;this.hide(),s&&this.callbacks.onDismissTip(s)})}}function ks(i){const t=[{label:i("ui.controls.move"),keys:"WASD · 방향키 / 끌기",wide:!0},{label:i("ui.controls.dash"),keys:"길게 누르기 · 쓸기 · Space",wide:!0,sub:"화면을 눌러 방향을 잡고 떼면 경공 — 급하면 빠르게 쓸어넘기기"},{label:i("ui.controls.ultimate"),keys:"E"},{label:i("ui.controls.cards"),keys:"1 · 2 · 3"},{label:i("ui.controls.pause"),keys:"Esc / P"},{label:i("ui.controls.mute"),keys:"M"}].map(r=>`
        <div class="u1-ctrl-item ${r.wide?"wide":""}">
          <div class="u1-ctrl-main-row">
            <span class="u1-ctrl-label">${n(r.label)}</span>
            <kbd class="u1-ctrl-kbd">${n(r.keys)}</kbd>
          </div>
          ${r.sub?`<div class="u1-ctrl-sub">${n(r.sub)}</div>`:""}
        </div>
      `).join(""),a=`
    <div class="u1-ctrl-tech-list">
      <div class="u1-ctrl-tech-row">
        <span class="u1-ctrl-tech-tag">${n(i("ui.controls.qiChargeLabel"))}</span>
        <span class="u1-ctrl-tech-desc">${n(i("ui.controls.qiChargeDesc"))}</span>
      </div>
      <div class="u1-ctrl-tech-row">
        <span class="u1-ctrl-tech-tag">${n(i("ui.controls.postDashLabel"))}</span>
        <span class="u1-ctrl-tech-desc">${n(i("ui.controls.postDashDesc"))}</span>
      </div>
    </div>
  `;return`
    <div class="u1-section-label">${n(i("ui.controls.heading"))}</div>
    <div class="u1-controls-table" role="region" aria-label="${n(i("ui.controls.heading"))}">
      ${t}
    </div>
    ${a}
  `}class Io{el;t;callbacks;open=!1;confirmAbandon=!1;lastSnap=null;lastSkills=null;lastSettings=null;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true")}show(e,t,a){this.lastSnap=e,this.lastSkills=t,a&&(this.lastSettings=a),!this.open&&(this.open=!0,this.confirmAbandon=!1,this.el.style.display="flex",this.render(e,t))}refreshAudio(e){if(this.lastSettings=e,!this.open||!this.lastSnap||!this.lastSkills)return;const t=!e.muted&&e.bgmEnabled!==!1,a=!e.muted&&e.sfxEnabled!==!1,r=this.el.querySelector('[data-action="pause-toggle-bgm"]'),o=this.el.querySelector('[data-action="pause-toggle-sfx"]');r&&(r.classList.toggle("off",!t),r.setAttribute("aria-pressed",String(t)),r.innerHTML=L(t?"musicOn":"musicOff",16)),o&&(o.classList.toggle("off",!a),o.setAttribute("aria-pressed",String(a)),o.innerHTML=L(a?"sfxOn":"sfxOff",16))}hide(){this.open&&(this.open=!1,this.confirmAbandon=!1,this.el.style.display="none",this.el.innerHTML="")}renderEvoGuide(e,t){const a=this.t,r=new Set(e.passives.map(s=>s.id)),o=[];for(const s of e.weapons){if(s.evolved){o.push(`
          <div class="u1-evo-row awakened">
            <span class="u1-evo-pair">${n(s.name)}</span>
            <span class="u1-path-pill cleared">${n(a("ui.pause.evoAwakened"))}</span>
          </div>
        `);continue}const d=t[s.id];if(!d?.evolve)continue;const c=d.evolve.needs,u=d.evolve.into,p=t[c]?.name??c,g=t[u]?.name??u,h=r.has(c);o.push(`
        <div class="u1-evo-row ${h?"ready":""}">
          <span class="u1-evo-pair">${n(s.name)} + ${n(p)} → <strong>${n(g)}</strong></span>
          <span class="u1-path-pill ${h?"cleared":""}">${n(h?a("ui.pause.evoReady"):a("ui.pause.evoMissing",{partner:p}))}</span>
        </div>
      `)}return o.length===0?"":`
      <div class="u1-section-label">${n(a("ui.pause.evoGuideTitle"))}</div>
      <div class="u1-evo-list">${o.join("")}</div>
    `}render(e,t){const a=this.t,r=Math.max(0,Math.round(((e.stats?.might??1)-1)*100));let o="";for(let x=0;x<xi;x+=1){const v=e.weapons[x];if(!v)o+=`<div class="u1-equip-chip empty"><div class="u1-equip-meta">${n(a("ui.pause.emptySlot"))}</div></div>`;else{const k=v.evolved?`${a("ui.levelup.badgeAwaken")}${v.totalDamage?` · ${ot(v.totalDamage)}`:""}`:`${v.level}${a("ui.common.starSuffix")}${v.totalDamage?` · ${ot(v.totalDamage)}`:""}`,b=ni(v.id,e.characterId,t,void 0,v.sectOwnerId,v.isOwnSectSkill);let A=[];if(v.powerBreakdown&&v.powerBreakdown.length>0)A=v.powerBreakdown.map(q=>({label:q.label,pct:Math.round(q.pct)}));else{const q=b.isOwnSect,S=b.basePowerPct;A.push({label:q?"본문":"기본",pct:S}),r>0&&A.push({label:"수련·내공",pct:r})}const $=typeof v.powerTotalPct=="number"?Math.round(v.powerTotalPct):A.reduce((q,S)=>q+S.pct,0),T=A.length>1?A.map((q,S)=>S===0?`${q.label} ${q.pct}%`:`+ ${q.label} ${q.pct}%`).join(" "):b.isOwnSect?`기본 100% + 본문 ${b.ownBonusPct}%`:"";o+=`
          <div class="u1-equip-chip weapon-chip ${b.isOwnSect?"own-sect":""}">
            <div class="u1-equip-icon">${ue(v.icon,28)}</div>
            <div class="u1-equip-body">
              <div class="u1-equip-name">${n(v.name)}</div>
              <div class="u1-equip-meta u1-tabular-num">${n(k)}</div>
              <div class="u1-equip-pwr-row">
                <div class="u1-equip-pwr-head">
                  <span class="u1-equip-pwr-total ${b.isOwnSect?"own":""} u1-tabular-num">위력 ${$}%</span>
                  <button type="button" class="u1-pwr-qbtn mini" data-action="open-power-help" aria-label="위력 보는 법">?</button>
                </div>
                ${T?`<span class="u1-equip-pwr-detail u1-tabular-num">${n(T)}</span>`:""}
              </div>
            </div>
          </div>
        `}}let s="";for(let x=0;x<vi;x+=1){const v=e.passives[x];v?s+=`
          <div class="u1-equip-chip">
            <div class="u1-equip-icon passive">${ue(v.icon,28)}</div>
            <div style="min-width:0">
              <div class="u1-equip-name">${n(v.name)}</div>
              <div class="u1-equip-meta">${v.level}${n(a("ui.common.starSuffix"))}${v.summary?` · ${n(v.summary)}`:""}</div>
            </div>
          </div>
        `:s+=`<div class="u1-equip-chip empty"><div class="u1-equip-meta">${n(a("ui.pause.emptySlot"))}</div></div>`}const d=e.stats,c=`
      <div class="u1-stat-pills">
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${n(a("ui.pause.statMight"))}</div>
          <div class="u1-stat-pill-v">${Math.round((d?.might??1)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${n(a("ui.pause.statCooldown"))}</div>
          <div class="u1-stat-pill-v">${Math.round((d?.cooldown??1)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${n(a("ui.pause.statArea"))}</div>
          <div class="u1-stat-pill-v">${Math.round((d?.area??1)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${n(a("ui.pause.statMove"))}</div>
          <div class="u1-stat-pill-v">${(d?.moveSpeed??3.2).toFixed(1)}</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${n(a("ui.pause.statCrit"))}</div>
          <div class="u1-stat-pill-v">${Math.round((d?.critChance??.05)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${n(a("ui.pause.statArmor"))}</div>
          <div class="u1-stat-pill-v">${Math.round(d?.armor??0)}</div>
        </div>
      </div>
    `,u=se[e.characterId]??se.huashan,p=de(e.characterId,e.sectColor||u.color,u.secondaryColor,"avatar",u.name),g=this.renderEvoGuide(e,t),h=!this.lastSettings?.muted&&this.lastSettings?.bgmEnabled!==!1,f=!this.lastSettings?.muted&&this.lastSettings?.sfxEnabled!==!1;this.el.innerHTML=`
      <div class="u1-sheet-panel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head u1-pause-sheet-head">
          <div style="display:flex;align-items:center;gap:10px;min-width:0">
            <div class="u1-sheet-avatar-wrap">${p}</div>
            <div style="min-width:0">
              <div class="u1-sheet-title">${n(a("ui.pause.title"))}</div>
              <div class="u1-sheet-sub">${le(e.elapsedSec)} · ${n(a("ui.common.levelPrefix"))} ${e.level} · ${n(a("ui.hud.kills"))} ${F(e.kills)}</div>
            </div>
          </div>
          <div class="u1-pause-head-right">
            <div class="u1-quick-audio-row compact" role="group" aria-label="빠른 소리 켬 끔">
              <button
                type="button"
                class="u1-quick-audio-btn ${h?"":"off"}"
                data-action="pause-toggle-bgm"
                aria-pressed="${h}"
                aria-label="${n(`${a("ui.audio.bgmLabel")} ${a(h?"ui.audio.stateOn":"ui.audio.stateOff")}`)}"
                title="${n(a("ui.audio.bgmLabel"))}"
              >${L(h?"musicOn":"musicOff",16)}</button>
              <button
                type="button"
                class="u1-quick-audio-btn ${f?"":"off"}"
                data-action="pause-toggle-sfx"
                aria-pressed="${f}"
                aria-label="${n(`${a("ui.audio.sfxLabel")} ${a(f?"ui.audio.stateOn":"ui.audio.stateOff")}`)}"
                title="${n(a("ui.audio.sfxLabel"))}"
              >${L(f?"sfxOn":"sfxOff",16)}</button>
            </div>
            <span class="u1-silver-chip">${L("silver",14)} ${F(e.silver)}</span>
          </div>
        </div>

        <div class="u1-sheet-body">
          <div class="u1-section-label">${n(a("ui.pause.equippedWeapons"))} (${e.weapons.length}/${xi})</div>
          <div class="u1-equip-grid">${o}</div>

          <div class="u1-section-label">${n(a("ui.pause.equippedPassives"))} (${e.passives.length}/${vi})</div>
          <div class="u1-equip-grid">${s}</div>

          ${g}

          ${c}

          ${ks(a)}
        </div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-cta" data-action="resume">
            ${L("play",18)}
            <span>${n(a("ui.pause.resume"))}</span>
          </button>
          <div class="u1-sheet-foot-row u1-pause-foot-4">
            <button type="button" class="u1-btn u1-btn-glass" data-action="open-manual">
              <span>도감</span>
            </button>
            <button type="button" class="u1-btn u1-btn-glass" data-action="open-help">
              <span>${n(a("ui.settings.openHelp"))}</span>
            </button>
            <button type="button" class="u1-btn u1-btn-glass" data-action="settings">
              ${L("settings",15)}
              <span>${n(a("ui.pause.settings"))}</span>
            </button>
            <button type="button" class="u1-btn ${this.confirmAbandon?"u1-btn-danger":"u1-btn-glass"}" data-action="abandon">
              <span>${n(this.confirmAbandon?a("ui.pause.abandonConfirm"):a("ui.pause.abandon"))}</span>
            </button>
          </div>
        </div>
      </div>
    `,ze(this.el),Xe(this.el),this.el.querySelector('[data-action="pause-toggle-bgm"]')?.addEventListener("click",()=>this.callbacks.onToggleBgm?.()),this.el.querySelector('[data-action="pause-toggle-sfx"]')?.addEventListener("click",()=>this.callbacks.onToggleSfx?.()),this.el.querySelector('[data-action="resume"]')?.addEventListener("click",()=>this.callbacks.onResume()),this.el.querySelector('[data-action="settings"]')?.addEventListener("click",()=>this.callbacks.onOpenSettings()),this.el.querySelector('[data-action="open-help"]')?.addEventListener("click",()=>this.callbacks.onOpenHelp?.("power")),this.el.querySelector('[data-action="open-manual"]')?.addEventListener("click",()=>{const x=[...e.weapons.map(v=>v.id),...e.passives.map(v=>v.id)];this.callbacks.onOpenManual?.(e.characterId,x)}),this.el.querySelectorAll('[data-action="open-power-help"]').forEach(x=>{x.addEventListener("click",v=>{v.stopPropagation(),this.callbacks.onOpenHelp?.("power")})}),this.el.querySelector('[data-action="abandon"]')?.addEventListener("click",()=>{this.confirmAbandon?this.callbacks.onAbandon():(this.confirmAbandon=!0,this.render(e,t))})}}const Ss="gupa_pwa_hint_dismissed_v1",Bo="구파일방: 혈월의 밤 — 무협 생존 액션",ji="구파일방: 혈월의 밤",Aa="어둠이 가장 짙은 혈월 아래, 진짜 고수들의 밤이 시작된다.",Fi="./assets/pwa/og-image.png";let lt=null,Ui=!1;const Ga=new Set;function Qt(i,e){typeof document>"u"||document.head.querySelector(i)||document.head.appendChild(e())}function me(i,e,t){if(typeof document>"u")return;let a=document.head.querySelector(`meta[${i}="${e}"]`);a||(a=document.createElement("meta"),a.setAttribute(i,e),document.head.appendChild(a)),a.content=t}function zo(){if(typeof document>"u"||Ui)return;Ui=!0,document.title=Bo;const i=document.head.querySelector('link[rel="icon"]');if(i)i.type="image/png",i.sizes.value="32x32",i.href="./assets/pwa/favicon-32.png";else{const e=document.createElement("link");e.rel="icon",e.type="image/png",e.setAttribute("sizes","32x32"),e.href="./assets/pwa/favicon-32.png",document.head.appendChild(e)}Qt('link[rel="icon"][sizes="64x64"]',()=>{const e=document.createElement("link");return e.rel="icon",e.type="image/png",e.setAttribute("sizes","64x64"),e.href="./assets/pwa/favicon-64.png",e}),me("name","description",Aa),me("property","og:type","website"),me("property","og:locale","ko_KR"),me("property","og:title",ji),me("property","og:description",Aa),me("property","og:image",Fi),me("property","og:image:width","1200"),me("property","og:image:height","630"),me("name","twitter:card","summary_large_image"),me("name","twitter:title",ji),me("name","twitter:description",Aa),me("name","twitter:image",Fi),Qt('link[rel="manifest"]',()=>{const e=document.createElement("link");return e.rel="manifest",e.href="./manifest.webmanifest",e}),me("name","theme-color","#0a0e1b"),me("name","apple-mobile-web-app-capable","yes"),me("name","apple-mobile-web-app-status-bar-style","black-translucent"),me("name","mobile-web-app-capable","yes"),me("name","apple-mobile-web-app-title","구파일방"),Qt('link[rel="apple-touch-icon"]',()=>{const e=document.createElement("link");return e.rel="apple-touch-icon",e.href="./assets/pwa/apple-touch-icon.png",e}),Qt('link[rel="apple-touch-startup-image"]',()=>{const e=document.createElement("link");return e.rel="apple-touch-startup-image",e.href="./assets/pwa/splash-portrait.png",e}),window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),lt=e,Ga.forEach(t=>t())}),window.addEventListener("appinstalled",()=>{lt=null,Va(),Ga.forEach(e=>e())})}function $s(){if(typeof window>"u")return!1;try{return window.matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches?!0:!!navigator.standalone}catch{return!1}}function Po(){try{return sessionStorage.getItem(Ss)==="1"}catch{return!1}}function Va(){try{sessionStorage.setItem(Ss,"1")}catch{}}function Ka(){return lt!==null}async function Ms(){if(!lt)return"unavailable";try{await lt.prompt();const i=await lt.userChoice;return lt=null,Ga.forEach(e=>e()),i.outcome}catch{return"unavailable"}}function Do(){return typeof document<"u"&&!!document.fullscreenElement}async function No(){if(typeof document>"u")return!1;try{if(document.fullscreenElement)return await document.exitFullscreen(),!1;const i=document.documentElement;if(i.requestFullscreen){await i.requestFullscreen();try{const e=screen.orientation;e&&typeof e.lock=="function"&&await e.lock("portrait")}catch{}return!0}}catch{}return!1}const qo=[{id:"fastestClear",labelKey:"ui.ranking.tabFastest"},{id:"bestTime",labelKey:"ui.ranking.tabSurvival"},{id:"mostKills",labelKey:"ui.ranking.tabKills"},{id:"bySect",labelKey:"ui.ranking.tabSect"}];function Oo(i){try{const e=new Date(i),t=String(e.getMonth()+1).padStart(2,"0"),a=String(e.getDate()).padStart(2,"0");return`${t}.${a}`}catch{return"--.--"}}function Ho(){try{const i=new URLSearchParams(window.location.search);return i.get("ranking")==="1"||i.get("ranking")==="true"||i.get("ranking")==="global"}catch{return!1}}function _o(){try{return new URLSearchParams(window.location.search).get("ranking")==="global"?"global":"local"}catch{return"local"}}function Gi(){try{const i=window,e=i.__game?.leaderboardProvider??i.__game?.globalLeaderboard??i.__GUPA_LEADERBOARD_PROVIDER__;if(!e||typeof e!="object"||typeof e.isEnabled=="function"&&!e.isEnabled())return null;if(typeof e.queryGlobal=="function"||typeof e.fetchTop=="function")return e}catch{}return null}class jo{el;t;callbacks;openState=!1;scope="local";category="bestTime";stageFilter="all";sectFilter="all";save=null;data=null;nickname="";authConfig=null;highlightRunId=null;prevBestRank=null;isTabCrossFade=!1;globalLoading=!1;globalError="";globalEntries=[];globalMyEntry=null;globalQueryKey="";globalReqSeq=0;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop u1-rank-backdrop",this.el.style.zIndex="43",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.setAttribute("aria-label",e("ui.ranking.title")),this.el.addEventListener("click",a=>{a.target===this.el&&this.callbacks.onClose()})}isOpenModal(){return this.openState}open(e,t,a,r,o){ne("ranking"),this.openState=!0,this.save=e,this.data=t,this.nickname=a,this.authConfig=r??null,o?.scope&&(this.scope=o.scope),o?.category&&(this.category=o.category),this.highlightRunId=o?.highlightRunId??null,this.prevBestRank=o?.prevBestRank??null,this.isTabCrossFade=!1,this.el.style.display="flex",this.render()}refresh(e,t){this.save=e,this.nickname=t,this.openState&&(this.isTabCrossFade=!1,this.render())}close(){this.openState&&(ne("ranking"),this.openState=!1,this.highlightRunId=null,this.prevBestRank=null,this.isTabCrossFade=!1,this.el.style.display="none",this.el.innerHTML="")}renderMetricPrimary(e){return this.category==="mostKills"?`${F(e.kills)}명`:le(e.elapsedSec)}renderMetricSub(e){const t=Ae.find(r=>r.id===e.stageId),a=t?`${t.order}장`:e.stageId;return this.category==="mostKills"?`${a} · ${le(e.elapsedSec)}`:this.category==="fastestClear"?`${a} 돌파 · ${F(e.kills)}처치`:`${a}${e.victory?" 돌파":""} · ${F(e.kills)}처치`}renderRowHtml(e,t,a={}){const r=this.data,o=r?.characters[e.characterId]??se[e.characterId]??se.huashan,s=e.companionId?r?.characters[e.companionId]??se[e.companionId]??null:null,d=e.rank===1?"rank-1":e.rank===2?"rank-2":e.rank===3?"rank-3":"rank-n",c=!a.reduceMotion&&e.rank<=3&&!a.isPinned?"has-medal-sheen":"",u=[!a.isPinned&&!a.reduceMotion?"u1-rank-row-enter":"",a.isNewRise&&!a.reduceMotion?"u1-rank-row-rise":"",a.isPushedDown&&!a.reduceMotion?"u1-rank-row-pushed":"",c].filter(Boolean).join(" "),p=[`--u1-rank-idx:${Math.min(t,12)}`];a.isNewRise&&a.riseFromPx&&p.push(`--u1-rise-from:${Math.round(a.riseFromPx)}px`);const g=a.isPinned?"":`data-rank-num="${e.rank}"`,h=`<div class="u1-rank-badge u1-tabular-num ${d}" ${g}>${e.rank}</div>`,f=de(e.characterId,o.color,o.secondaryColor,"avatar",o.name),x=s?`<span class="u1-rank-tag ally">동행·${n(s.sect)}</span>`:'<span class="u1-rank-tag solo">독행</span>',v=`<span class="u1-rank-tag train u1-tabular-num">수련${e.trainingLevels}</span>`,k=Oo(e.timestamp),b=e.versionUnverified?`<span class="u1-rank-ver-tag unverified">${n(e.versionNote||"판본 미확인")}</span>`:e.isLegacyBuild?`<span class="u1-rank-ver-tag legacy">${n(e.versionNote||"이전 판")}</span>`:"",A=e.isLegacyBuild&&!a.isPinned?"is-legacy":"";let $="";if(a.isNewRise){const y=a.rankDelta??0,C=y>0?`▲${y}`:"신규";$=`<span class="u1-rank-delta-chip" role="status">${n(C)}</span>`}const T=this.category==="mostKills"?"kills":"time",q=this.category==="mostKills"?e.kills:e.elapsedSec,S=a.isPinned?"":`data-rank-score="${Math.round(q)}" data-score-type="${T}"`;return`
      <div class="u1-rank-row ${d} ${e.isMe?"is-me":""} ${A} ${a.isPinned?"pinned":""} ${u}" style="${p.join(";")}">
        ${h}
        <div class="u1-rank-avatar" style="--sect-color:${n(o.color)}">${f}</div>
        <div class="u1-rank-main">
          <div class="u1-rank-top-line">
            <div class="u1-rank-name-line">
              <strong class="u1-rank-nick">${n(e.nickname)}</strong>
              ${$}
              ${b}
              ${a.isPinned?'<span class="u1-rank-my-chip">내 최고</span>':""}
            </div>
            <span class="u1-rank-sect">${n(o.sect)}</span>
          </div>
          <div class="u1-rank-bottom-line">
            <div class="u1-rank-meta-line">
              ${v}
              ${x}
            </div>
            <div class="u1-rank-score-sub u1-tabular-num">${n(this.renderMetricSub(e))}</div>
          </div>
        </div>
        <div class="u1-rank-right-col">
          <div class="u1-rank-score-val u1-tabular-num" ${S}>${n(this.renderMetricPrimary(e))}</div>
          <div class="u1-rank-date u1-tabular-num">${n(k)}</div>
        </div>
      </div>
    `}render(){if(!this.save||!this.data)return;ne("ranking");const e=this.t,t=wt(),a=this.authConfig?.serverLabel||e("ui.auth.serverLabel"),r=qo.map(h=>`
        <button
          type="button"
          class="u1-rank-cat-btn ${this.category===h.id?"active":""}"
          data-cat="${h.id}"
        >
          <span>${n(e(h.labelKey))}</span>
        </button>
      `).join("");let o="";if(this.scope==="local"||Gi())if(this.category==="bySect"){const h=gt(this.data.characters);o=`<div class="u1-rank-filter-bar" role="tablist" aria-label="문파 걸러보기">${[`<button type="button" class="u1-rank-filter-pill ${this.sectFilter==="all"?"active":""}" data-sect-filter="all">전체 문파</button>`,...h.map(x=>`
              <button
                type="button"
                class="u1-rank-filter-pill ${this.sectFilter===x.id?"active":""}"
                data-sect-filter="${n(x.id)}"
              >${n(x.sect)}</button>
            `)].join("")}</div>`}else o=`<div class="u1-rank-filter-bar" role="tablist" aria-label="장 걸러보기">${[`<button type="button" class="u1-rank-filter-pill ${this.stageFilter==="all"?"active":""}" data-stage-filter="all">전체 장</button>`,...Ae.map(f=>`
              <button
                type="button"
                class="u1-rank-filter-pill ${this.stageFilter===f.id?"active":""}"
                data-stage-filter="${n(f.id)}"
              >${f.order}장</button>
            `)].join("")}</div>`;const s=Gi();let d="",c="",u=[];if(this.scope==="global")if(!s)d=`
          <div class="u1-rank-locked-card" role="status">
            <div class="u1-rank-locked-icon">${L("lock",28)}</div>
            <span class="u1-test-server-badge">${n(a)}</span>
            <h3 class="u1-rank-locked-title">${n(e("ui.ranking.globalLockedTitle"))}</h3>
            <p class="u1-rank-locked-desc">${n(e("ui.ranking.globalLockedDesc"))}</p>
            <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="switch-local">
              <span>${n(e("ui.ranking.viewMyRecords"))}</span>
            </button>
          </div>
        `;else{const h=`${this.category}:${this.stageFilter}:${this.sectFilter}`;this.globalQueryKey!==h&&!this.globalLoading&&this.triggerGlobalFetch(s,h);const f='<div class="u1-rank-guest-hint">현재 판본 상위 50 · 게스트도 열람 가능하며 구글 연결 시 기록이 등록됩니다</div>';if(this.globalLoading){const x=Array.from({length:5},()=>`
            <div class="u1-rank-skel-row" aria-hidden="true">
              <span class="u1-skel-dot"></span>
              <span class="u1-skel-avatar"></span>
              <div class="u1-skel-lines"><span class="u1-skel-line w70"></span><span class="u1-skel-line w45"></span></div>
              <span class="u1-skel-score"></span>
            </div>
          `).join("");d=`${f}<div class="u1-rank-list" aria-busy="true">${x}</div>`}else if(this.globalError)d=`
            ${f}
            <div class="u1-rank-locked-card" role="alert">
              <h3 class="u1-rank-locked-title">${n(this.globalError)}</h3>
              <div style="display:flex;gap:8px;justify-content:center">
                <button type="button" class="u1-btn u1-btn-sect u1-compact-btn" data-action="retry-global"><span>다시 불러오기</span></button>
                <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="switch-local"><span>${n(e("ui.ranking.viewMyRecords"))}</span></button>
              </div>
            </div>
          `;else if(this.globalEntries.length===0)d=`
            ${f}
            <div class="u1-rank-empty">
              <div class="u1-rank-empty-icon">${L("trophy",26)}</div>
              <p class="u1-rank-empty-text">현재 판본의 첫 강호 기록을 남겨 보시오.</p>
            </div>
          `;else{u=this.globalEntries.slice(0,50),d=`
            ${f}
            <div class="u1-rank-list" role="list">
              ${u.map((v,k)=>this.renderRowHtml(v,k,{isPinned:!1,reduceMotion:t.reduceMotion})).join("")}
            </div>
          `;const x=this.globalMyEntry??u.find(v=>v.isMe)??null;x&&(c=`
              <div class="u1-rank-my-pinned" aria-label="내 순위 고정">
                <div class="u1-rank-pinned-label">내 전체 순위</div>
                ${this.renderRowHtml(x,0,{isPinned:!0,reduceMotion:t.reduceMotion})}
              </div>
            `)}}else if(u=Tt(this.save,this.nickname,{category:this.category,stageId:this.stageFilter,characterId:this.sectFilter}),u.length===0){const h=this.category==="fastestClear"?e("ui.ranking.emptyClear"):e("ui.ranking.emptyLocal");d=`
          <div class="u1-rank-empty">
            <div class="u1-rank-empty-icon">${L("trophy",26)}</div>
            <p class="u1-rank-empty-text">${n(h)}</p>
            ${this.callbacks.onStartPlay?`<button type="button" class="u1-btn u1-btn-cta u1-compact-btn" data-action="start-play">${n(e("ui.ranking.startRunBtn"))}</button>`:""}
          </div>
        `}else{const h=this.highlightRunId?u.findIndex(b=>b.id===this.highlightRunId):-1,f=h>=0?Math.max(0,u.length-1-h):0,x=h>=0?this.prevBestRank&&this.prevBestRank>u[h].rank?this.prevBestRank-u[h].rank:f:0,v=Math.min(260,Math.max(64,f*66));d=`
          <div class="u1-rank-list" role="list">
            ${u.map((b,A)=>this.renderRowHtml(b,A,{isPinned:!1,isNewRise:A===h,isPushedDown:h>=0&&A>h,riseFromPx:v,rankDelta:x,reduceMotion:t.reduceMotion})).join("")}
          </div>
        `;const k=u[0];c=`
          <div class="u1-rank-my-pinned" aria-label="내 최고 기록 고정">
            <div class="u1-rank-pinned-label">${n(e("ui.ranking.myPinnedLabel"))}</div>
            ${this.renderRowHtml(k,0,{isPinned:!0,isNewRise:h===0,rankDelta:h===0?x:0,reduceMotion:t.reduceMotion})}
          </div>
        `}const p=this.isTabCrossFade&&!t.reduceMotion?"u1-rank-crossfade":"";this.el.innerHTML=`
      <div class="u1-sheet-panel u1-rank-panel ${t.reduceMotion?"u1-motion-reduced":""}" data-ref="rankPanel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head u1-rank-head">
          <div class="u1-rank-head-title-wrap">
            <div class="u1-sheet-title">${n(e("ui.ranking.title"))}</div>
            <span class="u1-rank-head-nick">${n(this.nickname)}</span>
          </div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${n(e("ui.common.close"))}">
            ${L("close",18)}
          </button>
        </div>

        <div class="u1-rank-controls">
          <div class="u1-rank-scope-seg" role="tablist" aria-label="순위 범위">
            <button type="button" class="u1-rank-scope-btn ${this.scope==="local"?"active":""}" data-scope="local">
              <span>${n(e("ui.ranking.scopeLocal"))}</span>
            </button>
            <button type="button" class="u1-rank-scope-btn ${this.scope==="global"?"active":""}" data-scope="global">
              ${s?"":L("lock",13)}
              <span>${n(e("ui.ranking.scopeGlobal"))}</span>
            </button>
          </div>

          <div class="u1-rank-cat-tabs" role="tablist" aria-label="순위 분류">
            ${r}
          </div>

          ${o}
        </div>

        <div class="u1-sheet-body u1-rank-body ${p}">
          ${d}
        </div>

        ${c}
      </div>
    `,ze(this.el);const g=this.el.querySelector('[data-ref="rankPanel"]');if(this.scope==="local"&&u.length>0){const h=u.length;this.el.querySelectorAll("[data-rank-num]").forEach((v,k)=>{const b=Number(v.dataset.rankNum||"1"),A=Math.max(b+3,Math.min(h+2,b+6));be({el:v,from:A,to:b,durationMs:500,delayMs:Math.min(k,10)*40,format:$=>String(Math.max(1,Math.round($))),scope:"ranking",popOnFinish:b<=3,sound:k===0?"confirmOnly":"none"})}),this.el.querySelectorAll("[data-rank-score]").forEach((v,k)=>{const b=Number(v.dataset.rankScore||"0"),A=v.dataset.scoreType||"time";b>0&&be({el:v,from:0,to:b,durationMs:500,delayMs:Math.min(k,10)*40,format:$=>A==="kills"?`${F(Math.round($))}명`:le($),scope:"ranking",popOnFinish:k===0,sound:k===0?"tickAndConfirm":"none"})})}g&&(qt("ranking",()=>{g.classList.add("u1-motion-skipped")}),g.addEventListener("pointerdown",h=>{if(!us("ranking"))return;const f=h.target;ea("ranking"),(!f||!f.closest("button"))&&h.stopPropagation()},{capture:!0})),this.el.querySelector('[data-action="close"]')?.addEventListener("click",()=>this.callbacks.onClose()),this.el.querySelector('[data-action="switch-local"]')?.addEventListener("click",()=>{this.scope="local",this.isTabCrossFade=!0,this.render()}),this.el.querySelector('[data-action="retry-global"]')?.addEventListener("click",()=>{this.globalQueryKey="",this.globalError="",this.render()}),this.el.querySelector('[data-action="start-play"]')?.addEventListener("click",()=>{this.callbacks.onClose(),this.callbacks.onStartPlay?.()}),this.el.querySelectorAll("[data-scope]").forEach(h=>{h.addEventListener("click",()=>{const f=h.dataset.scope;f&&f!==this.scope&&(this.scope=f,this.isTabCrossFade=!0,this.render())})}),this.el.querySelectorAll("[data-cat]").forEach(h=>{h.addEventListener("click",()=>{const f=h.dataset.cat;f&&f!==this.category&&(this.category=f,this.isTabCrossFade=!0,this.render())})}),this.el.querySelectorAll("[data-stage-filter]").forEach(h=>{h.addEventListener("click",()=>{const f=h.dataset.stageFilter||"all";f!==this.stageFilter&&(this.stageFilter=f,this.isTabCrossFade=!0,this.render())})}),this.el.querySelectorAll("[data-sect-filter]").forEach(h=>{h.addEventListener("click",()=>{const f=h.dataset.sectFilter||"all";f!==this.sectFilter&&(this.sectFilter=f,this.isTabCrossFade=!0,this.render())})})}triggerGlobalFetch(e,t){this.globalLoading=!0,this.globalError="",this.globalQueryKey=t;const a=++this.globalReqSeq,r=e.queryGlobal??e.fetchTop;if(!r){this.globalLoading=!1,this.globalError="잠시 후 다시 시도하시오";return}Promise.resolve(r.call(e,{category:this.category,stageId:this.stageFilter,characterId:this.sectFilter,limit:50})).then(o=>{a!==this.globalReqSeq||!this.openState||(this.globalLoading=!1,Array.isArray(o)?(this.globalEntries=o,this.globalMyEntry=o.find(s=>s.isMe)??null):o&&Array.isArray(o.entries)?(this.globalEntries=o.entries,this.globalMyEntry=o.myEntry??o.entries.find(s=>s.isMe)??null):(this.globalEntries=[],this.globalMyEntry=null),this.isTabCrossFade=!1,this.render())}).catch(()=>{a!==this.globalReqSeq||!this.openState||(this.globalLoading=!1,this.globalError="잠시 후 다시 시도하시오",this.render())})}}class Fo{el;t;callbacks;isOpen=!1;activeTab="history";codexCat="weapons";achieveCat="all";lastSave=null;lastData=null;achievements=sn();ribbonTitle="";ribbonTimer=null;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="41",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",a=>{a.target===this.el&&this.callbacks.onClose()})}open(e,t,a="history"){this.isOpen=!0,this.activeTab=a,this.lastSave=e,this.lastData=t,this.el.style.display="flex",this.render(),this.achievements.length===0&&Si().then(r=>{this.achievements=r,this.isOpen&&this.activeTab==="achievements"&&this.render()})}isOpenModal(){return this.isOpen}close(){this.isOpen&&(this.ribbonTimer!==null&&(window.clearTimeout(this.ribbonTimer),this.ribbonTimer=null),this.ribbonTitle="",this.isOpen=!1,this.el.style.display="none",this.el.innerHTML="")}showBrushRibbon(e){this.ribbonTimer!==null&&(window.clearTimeout(this.ribbonTimer),this.ribbonTimer=null),this.ribbonTitle=e,this.isOpen&&(this.render(),this.ribbonTimer=window.setTimeout(()=>{this.ribbonTimer=null,this.ribbonTitle="";const t=this.el.querySelector(".u1-ach-brush-ribbon");t&&t.remove()},2400))}render(){if(!this.lastSave||!this.lastData)return;const e=this.lastSave,t=this.lastData,a=this.t,r=[["history",a("ui.records.tabHistory")],["codex",a("ui.records.tabCodex")],["achievements",a("ui.records.tabAchieve")],["daily",a("ui.records.tabDaily")]].map(([d,c])=>`<button type="button" class="u1-seg-pill-btn ${this.activeTab===d?"active":""}" data-hub-tab="${d}">${n(c)}</button>`).join("");let o="";this.activeTab==="history"?o=this.renderHistoryBody(e,t):this.activeTab==="codex"?o=this.renderCodexBody(e,t):this.activeTab==="achievements"?o=this.renderAchievementsBody(e,t):o=this.renderDailyBody(e,t);const s=this.ribbonTitle?`
        <div class="u1-ach-brush-ribbon" role="status" aria-live="polite">
          <span class="u1-ach-ribbon-tag">업적 달성</span>
          <strong class="u1-ach-ribbon-title">${n(this.ribbonTitle)}</strong>
        </div>
      `:"";this.el.innerHTML=`
      <div class="u1-sheet-panel u1-hub-sheet">
        <div class="u1-sheet-handle"></div>
        ${s}
        <div class="u1-sheet-head">
          <div class="u1-sheet-title">${n(a("ui.records.title"))}</div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${n(a("ui.common.close"))}">
            ${L("close",18)}
          </button>
        </div>

        <div class="u1-seg-pill u1-seg-4" style="margin:0 16px 10px">${r}</div>

        <div class="u1-sheet-body">${o}</div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${n(a("ui.common.close"))}</span>
          </button>
        </div>
      </div>
    `,ze(this.el),Xe(this.el),this.el.querySelectorAll('[data-action="close"]').forEach(d=>{d.addEventListener("click",()=>this.callbacks.onClose())}),this.el.querySelectorAll("[data-hub-tab]").forEach(d=>{d.addEventListener("click",()=>{this.activeTab=d.dataset.hubTab,this.activeTab==="achievements"&&this.achievements.length===0&&Si().then(c=>{this.achievements=c,this.isOpen&&this.render()}),this.render()})}),this.el.querySelectorAll("[data-codex-cat]").forEach(d=>{d.addEventListener("click",()=>{this.codexCat=d.dataset.codexCat,this.render()})}),this.el.querySelectorAll("[data-ach-cat]").forEach(d=>{d.addEventListener("click",()=>{this.achieveCat=d.dataset.achCat||"all",this.render()})}),this.el.querySelectorAll("[data-claim-ach]").forEach(d=>{d.addEventListener("click",()=>{const c=d.dataset.claimAch,u=this.achievements.find(g=>g.id===c);if(!u)return;const p=this.callbacks.onClaimAchievement(u);p&&(this.lastSave=p,this.showBrushRibbon(u.name))})}),this.el.querySelector('[data-action="start-daily"]')?.addEventListener("click",()=>{const d=aa();this.close(),this.callbacks.onStartDaily(d)}),this.el.querySelector('[data-action="empty-play"]')?.addEventListener("click",()=>{this.close(),this.callbacks.onQuickPlay?.()}),this.el.querySelector('[data-action="open-mastery"]')?.addEventListener("click",()=>{this.close(),this.callbacks.onOpenMastery?.()})}renderHistoryBody(e,t){const a=this.t,r=e.stats.bestSurvivalSec>0?le(e.stats.bestSurvivalSec):"--:--",o=Math.max(0,...Object.values(e.characterMastery).map(c=>c.score)),s=dt(o,t.meta),d=e.bestRecords.length===0?`
          <div class="u1-empty-card">
            <div class="u1-empty-ico">${L("moon",26)}</div>
            <div class="u1-empty-title">${n(a("ui.records.emptyTitle"))}</div>
            <div class="u1-empty-sub">${n(a("ui.records.emptySub"))}</div>
            ${this.callbacks.onQuickPlay?`<button type="button" class="u1-btn u1-btn-sect u1-compact-btn" style="margin-top:6px" data-action="empty-play">
                     ${L("play",15)}
                     <span>${n(a("ui.records.emptyCta"))}</span>
                   </button>`:""}
          </div>
        `:e.bestRecords.slice(0,10).map(c=>{const u=t.characters[c.characterId]??se[c.characterId],p=u?`${u.sect} ${u.name}`:c.characterId,g=Oe(c.stageId),h=c.isDaily?" · 일일":"";return`
                <div class="u1-setting-row">
                  <div style="min-width:0">
                    <div class="u1-setting-name">${n(p)} · ${n(g)}${h}</div>
                    <div class="u1-setting-desc">${le(c.elapsedSec)} · ${n(a("ui.hud.kills"))} ${F(c.kills)} · ${n(a("ui.common.levelPrefix"))} ${c.level}</div>
                  </div>
                  <span class="u1-path-pill ${c.victory?"cleared":""}">${n(c.victory?a("ui.records.victory"):a("ui.records.defeat"))}</span>
                </div>
              `}).join("");return`
      <div class="u1-result-metrics">
        <div class="u1-metric-card">
          <span class="u1-metric-k">${n(a("ui.records.bestSurvival"))}</span>
          <span class="u1-metric-v">${r}</span>
        </div>
        <div class="u1-metric-card">
          <span class="u1-metric-k">${n(a("ui.records.totalKills"))}</span>
          <span class="u1-metric-v">${F(e.stats.totalKills)}</span>
        </div>
        <div class="u1-metric-card">
          <span class="u1-metric-k">${n(a("ui.records.totalClears"))}</span>
          <span class="u1-metric-v">${F(e.stats.totalClears)} / ${F(e.stats.totalRuns)}</span>
        </div>
        <button type="button" class="u1-metric-card u1-metric-btn" data-action="open-mastery">
          <span class="u1-metric-k">${n(a("ui.charSelect.mastery"))} · 보기 ›</span>
          <span class="u1-metric-v">${n(a(s.nameKey)||s.fallbackName)}</span>
        </button>
      </div>

      <div class="u1-section-label">${n(a("ui.records.recentRuns"))}</div>
      ${d}
    `}renderCodexBody(e,t){const a=this.t,r=[["weapons",a("ui.codex.weapons")],["passives",a("ui.codex.passives")],["sect",a("ui.codex.sectSkills")],["evolutions",a("ui.codex.evolutions")],["enemies",a("ui.codex.enemies")]].map(([c,u])=>`<button type="button" class="u1-codex-pill ${this.codexCat===c?"active":""}" data-codex-cat="${c}">${n(u)}</button>`).join("");let o="",s=0,d=0;if(this.codexCat==="sect"){const c=gt(t.characters);d=c.length,o=c.map(u=>{const p=qe(e,u.id,u);p&&(s+=1);const g=u.sectSkill,h=t.skills[g],f=h?.name||Ze[g]||g,x=u.unlock.type==="clearStage"&&u.unlock.stage?`${Oe(u.unlock.stage)} 돌파 해금`:a("ui.common.locked"),v=h?.desc||`${u.sect} 문파 고유 절기`;return`
            <div class="u1-codex-card ${p?"":"unseen"}" style="--codex-sect-color:${n(u.color)}">
              <div class="u1-equip-icon ${p?"":"locked-sect"}">${p?ue(h?.icon||g,28):L("lock",15)}</div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                  <span class="u1-equip-name">${n(f)}</span>
                  <div style="display:flex;align-items:center;gap:4px;flex-shrink:0">
                    <span class="u1-codex-sect-tag"><i aria-hidden="true"></i>${n(u.sect)}</span>
                    <span class="u1-path-pill ${p?"cleared":""}">${n(a(p?"ui.codex.unlockedTag":"ui.common.locked"))}</span>
                  </div>
                </div>
                <div class="u1-equip-meta">${n(p?v:x)}</div>
                <div class="u1-codex-power-pill">${n(a("ui.codex.sectPowerLine"))}</div>
              </div>
            </div>
          `}).join("")}else if(this.codexCat==="enemies"){const c=Object.entries(t.enemies);d=c.length,o=c.map(([u,p])=>{const g=e.discoveredEnemies.includes(u);g&&(s+=1);const h=p.tier==="boss"?"마두":p.tier==="elite"?"정예":"무리";return g?`
            <div class="u1-codex-card">
              <div class="u1-equip-icon" style="${p.tier==="boss"?"background:rgba(224,71,66,0.22);color:#ff9b95":""}">${L("skull",16)}</div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                  <span class="u1-equip-name">${n(p.name)}</span>
                  <span class="u1-path-pill">${h}</span>
                </div>
                <div class="u1-equip-meta">체력 ${F(p.hp)} · 공격 ${p.damage} · 이동 ${p.speed}</div>
              </div>
            </div>
          `:`
              <div class="u1-codex-card unseen">
                <div class="u1-equip-icon">${L("lock",15)}</div>
                <div style="min-width:0;flex:1">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                    <span class="u1-equip-name">???</span>
                    <span class="u1-path-pill">${h}</span>
                  </div>
                  <div class="u1-equip-meta">${n(a("ui.codex.unknownEnemy"))}</div>
                </div>
              </div>
            `}).join("")}else{const c=this.codexCat==="weapons"?"weapon":this.codexCat==="passives"?"passive":"evolution",u=Object.entries(t.skills).filter(([,p])=>p.kind===c);d=u.length,o=u.map(([p,g])=>{const h=c==="evolution"&&e.discoveredEvolutions.includes(p)||e.discoveredSkills.includes(p);h&&(s+=1);const f=g.owner?t.characters[g.owner]?.sect??se[g.owner]?.sect??"":"공용";if(!h){const v=a(c==="evolution"?"ui.codex.unknownEvo":"ui.codex.unknownSkill");return`
              <div class="u1-codex-card unseen">
                <div class="u1-equip-icon">${L("lock",15)}</div>
                <div style="min-width:0;flex:1">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                    <span class="u1-equip-name">???</span>
                    <span class="u1-path-pill">${n(f)}</span>
                  </div>
                  <div class="u1-equip-meta">${n(v)}</div>
                </div>
              </div>
            `}const x=g.evolve&&t.skills[g.evolve.into]?`오의: ${t.skills[g.evolve.into].name}`:g.desc||(g.maxLevel?`최대 ${g.maxLevel}성`:"");return`
            <div class="u1-codex-card">
              <div class="u1-equip-icon ${c==="passive"?"passive":""}">${ue(g.icon||p,28)}</div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                  <span class="u1-equip-name">${n(g.name)}</span>
                  <span class="u1-path-pill">${n(f)}</span>
                </div>
                <div class="u1-equip-meta">${n(x)}</div>
              </div>
            </div>
          `}).join("")}return`
      <div class="u1-codex-cats">${r}</div>
      <div class="u1-section-label">${n(a("ui.codex.foundLabel",{found:s,total:d}))}</div>
      <div class="u1-codex-list">${o}</div>
    `}renderAchievementsBody(e,t){const a=this.t,r=this.achievements.map(p=>nn(p,e,t.meta)),o=r.filter(p=>p.completed).length,s=an.map(p=>`<button type="button" class="u1-codex-pill ${this.achieveCat===p.id?"active":""}" data-ach-cat="${p.id}">${n(p.label)}</button>`).join(""),c=[...this.achieveCat==="all"?r:r.filter(p=>p.def.category===this.achieveCat)].sort((p,g)=>{const h=p.completed&&!p.claimed?0:p.completed?2:1,f=g.completed&&!g.claimed?0:g.completed?2:1;return h-f}),u=c.length===0?'<div class="u1-setting-row" style="justify-content:center;color:var(--text-secondary)">업적 데이터를 불러오는 중...</div>':c.map(p=>{const g=Math.round(p.current/Math.max(1,p.target)*100),h=p.def.reward.type==="gold"&&p.def.reward.amount?`+${F(p.def.reward.amount)}${a("ui.common.silverUnit")}`:p.def.reward.type==="unlockCharacter"&&p.def.reward.id?`${t.characters[p.def.reward.id]?.sect??p.def.reward.id} 해금`:"";let f=`<span class="u1-path-pill u1-ach-prog-pill u1-tabular-num">${F(p.current)}/${F(p.target)}</span>`;p.completed&&!p.claimed?f=`<button type="button" class="u1-claim-btn u1-tabular-num" data-claim-ach="${n(p.def.id)}">${n(a("ui.achieve.claimBtn"))}${h?` ${n(h)}`:""}</button>`:p.claimed&&(f=`<span class="u1-path-pill cleared u1-ach-prog-pill">${n(a("ui.achieve.claimed"))}</span>`);const x=p.def.storyLine&&p.def.storyLine.trim()||(()=>{const b=`achieve.${p.def.id}.story`,A=a(b);return A&&A!==b?A:""})();let v=(p.def.desc||"").trim();x&&v.startsWith(x)&&(v=v.slice(x.length).replace(/^\s*[—–\-·:]\s*/,"").trim());const k=`${v} (${F(p.current)} / ${F(p.target)})${h&&!p.completed?` · 보상 ${h}`:""}`;return`
                <div class="u1-ach-card ${p.completed?"done":""}">
                  <div class="u1-ach-head-grid">
                    <div class="u1-ach-copy">
                      <div class="u1-setting-name">${n(p.def.name)}</div>
                      ${x?`<div class="u1-ach-story-line">${n(x)}</div>`:""}
                      <div class="u1-setting-desc u1-tabular-num">${n(k)}</div>
                    </div>
                    <div class="u1-ach-right">${f}</div>
                  </div>
                  <div class="u1-dmg-track" style="margin-top:8px">
                    <div class="u1-dmg-fill" style="width:${g}%;${p.completed?"background:var(--accent-jade)":""}"></div>
                  </div>
                </div>
              `}).join("");return`
      <div class="u1-codex-cats">${s}</div>
      <div class="u1-section-label">${n(a("ui.achieve.progress",{done:o,total:r.length}))}</div>
      <div class="u1-codex-list">${u}</div>
    `}renderDailyBody(e,t){const a=this.t,r=aa(),o=t.characters[r.characterId]??se[r.characterId]??se.huashan,s=Oe(r.stageId),d=e.dailyRecords[r.dateKey],c=de(r.characterId,o.color,o.secondaryColor,"avatar",o.name),u=d?`${le(d.bestTimeSec)} · ${a("ui.hud.kills")} ${F(d.bestKills)} (${d.attempts}회 도전)`:a("ui.daily.notTried");return`
      <div class="u1-daily-hero-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px">
          <span class="u1-path-pill" style="background:rgba(224,71,66,0.22);color:#ffb4ae">${n(r.dateKey)}</span>
          <span class="u1-path-pill">${n(a("ui.daily.seedLabel"))} #${r.seed}</span>
        </div>

        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
          <div style="width:52px;height:52px;flex-shrink:0">${c}</div>
          <div style="min-width:0">
            <div style="font-size:17px;font-weight:800;color:#fff">${n(s)}</div>
            <div style="font-size:12px;font-weight:600;color:var(--text-secondary)">${n(o.sect)} ${n(o.name)} · 은자 보상 +${r.silverBonusPct}%</div>
          </div>
          ${d?.cleared?`<span class="u1-path-pill cleared">${n(a("ui.daily.clearedTag"))}</span>`:""}
        </div>

        <div class="u1-daily-rule-box">
          <div style="font-size:11px;font-weight:700;color:var(--accent-silver)">${n(a("ui.daily.ruleLabel"))}</div>
          <div style="font-size:15px;font-weight:800;color:#fff;margin-top:2px">${n(r.ruleTitle)}</div>
          <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;line-height:1.4">${n(r.ruleDesc)}</div>
        </div>

        <div class="u1-setting-row" style="margin-top:10px;margin-bottom:12px">
          <span class="u1-setting-desc" style="margin:0">${n(a("ui.daily.bestToday"))}</span>
          <span class="u1-setting-name" style="font-size:13px">${n(u)}</span>
        </div>

        <button type="button" class="u1-btn u1-btn-cta" style="width:100%" data-action="start-daily">
          ${L("play",18)}
          <span>${n(a("ui.daily.startBtn"))}</span>
        </button>
      </div>
    `}}let Zt=null,Vi=null;function Uo(i,e,t){const a=k=>{const b=k.stats.maxHp??100,A=Math.max(.5,k.stats.damageTakenMult??1),$=k.stats.armor??0,T=k.stats.regen??0,q=k.stats.stillDamagePenalty??0;return b/A+$*16+T*38-q*35},r=k=>{const b=t[k.startSkill],A=Number(b?.base?.damage??12),$=Math.max(.2,Number(b?.base?.cooldown??1)),T=Math.max(1,Number(b?.base?.count??1)),q=A*T/$,S=k.stats.critChance??.05,y=1/Math.max(.5,k.stats.cooldown??1),C=k.stats.might??1,z=k.stats.eliteDamageMult??1,N=k.stats.summonDurationMult??1;return q*C*y*(1+S*.9)*(.7+.3*z)*(.8+.2*N)},o=k=>k.stats.moveSpeed??3.2,s=(k,b,A,$,T)=>{if(A<=b+.001)return Math.round(($+T)/2);const q=Math.max(0,Math.min(1,(k-b)/(A-b)));return Math.round($+q*(T-$))},d=e.map(a),c=e.map(r),u=e.map(o),p=Math.min(70,...d),g=Math.max(162,...d),h=Math.min(...c),f=Math.max(...c),x=Math.min(2.9,...u),v=Math.max(3.6,...u);return{attack:s(r(i),h,f,42,96),survive:s(a(i),p,g,24,96),mobility:s(o(i),x,v,40,96)}}function Go(i,e,t,a,r,o,s){const d=gt(t.characters),c=Math.max(0,d.findIndex(H=>H.id===a)),u=d[c]??d[0],p=qe(e,u.id,u),g=Nt()?d.length:d.filter(H=>qe(e,H.id,H)).length,h=e.characterMastery[u.id],f=dt(h?.score??0,t.meta),x=o(f.nameKey)||f.fallbackName,v=H=>t.skills[H]?.name||Ze[H]||H,k=Ta(u.id,u.startSkill,t),b=Ta(u.id,u.sectSkill,t),A=Ta(u.id,u.ultimate,t),$=Uo(u,d,t.skills),T=wt(),q=r!==0&&Zt!==null&&Vi!==u.id,S=q&&Zt?{...Zt}:{attack:0,survive:0,mobility:0},y={attack:q?$.attack-S.attack:0,survive:q?$.survive-S.survive:0,mobility:q?$.mobility-S.mobility:0};Zt={...$},Vi=u.id;const C=H=>!q||H===0?'<span class="u1-stat-delta empty" aria-hidden="true"></span>':`<span class="u1-stat-delta ${H>0?"up":"down"}" aria-hidden="true">${H>0?"▲":"▼"}</span>`,z=Math.round(u.stats.maxHp??100),N=u.unlock.type==="default"?o("ui.charSelect.unlockDefault"):u.unlock.type==="clearStage"&&u.unlock.stage?o("ui.charSelect.unlockStage",{stage:Oe(u.unlock.stage)}):o("ui.common.locked"),O=u.color,I=ut(O,.42),P=yt(O),D=r>0?"slide-from-right":r<0?"slide-from-left":"",G=d.map((H,ie)=>{const ee=ie===c,V=qe(e,H.id,H);return`<button type="button" class="u1-dot-btn ${ee?"active":""} ${V?"":"locked"}" data-char-id="${n(H.id)}" aria-label="${n(H.sect)}"></button>`}).join("");i.innerHTML=`
    <div
      class="u1-screen u1-char-fullbleed-screen"
      style="--sect-color:${n(O)};--sect-glow:${I};--sect-contrast:${P}"
    >
      <!-- Full-bleed top ~62% hero portrait with seamless dark fade into info card -->
      <div class="u1-char-hero-layer ${D}" data-ref="swipeZone">
        ${de(u.id,O,u.secondaryColor,"fullbleed",`${u.sect} ${u.name}`,!p)}
        <div class="u1-char-hero-sect-wash"></div>
        <div class="u1-char-hero-fade"></div>
        ${p?"":`
              <div class="u1-char-silhouette-badge">
                <div class="u1-char-lock-circle">${L("lock",26)}</div>
                <div class="u1-char-lock-caption">${n(N)}</div>
              </div>
            `}
      </div>

      <!-- Floating Top Navigation (QA-020: single-line title, no '1 / 10' overlapping portrait head!) -->
      <header class="u1-topbar u1-char-topbar">
        <button type="button" class="u1-icon-circle-btn u1-char-top-btn" data-action="back" aria-label="${n(o("ui.common.back"))}">
          ${L("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${n(o("ui.charSelect.heading"))}</div>
        </div>
        <span class="u1-silver-chip u1-char-top-btn">해금 ${g}/${d.length}</span>
      </header>

      <!-- Inset Swipe Chevrons (always inside viewport bounds, zero right clipping!) -->
      <button type="button" class="u1-swipe-arrow prev" data-action="prev" aria-label="이전 문파">
        ${L("chevronLeft",22)}
      </button>
      <button type="button" class="u1-swipe-arrow next" data-action="next" aria-label="다음 문파">
        ${L("chevronRight",22)}
      </button>

      <!-- Lower Anchored Info Card + Dots + Always-Visible CTA -->
      <div class="u1-char-lower-stack" data-ref="swipeLower">
        <section class="u1-char-info-sheet ${D}">
          <div class="u1-char-head-row">
            <div style="min-width:0;flex:1 1 auto">
              <div class="u1-char-sect-big">${n(u.sect)}</div>
              <div class="u1-char-subname">${n(u.title??"")} ${n(u.name)} · ${n(u.weaponName??"")} · 체력 ${z}</div>
            </div>
            <div class="u1-char-meta-right">
              <div class="u1-char-pill-row">
                <button type="button" class="u1-rank-pill u1-rank-pill-btn u1-char-manual-btn" data-action="open-sect-manual" aria-label="이 문파 무공 보기">
                  무공 보기 ›
                </button>
                <button type="button" class="u1-rank-pill u1-rank-pill-btn" data-action="mastery" aria-label="문파 경지 보기">
                  ${n(x)} · 경지 ›
                </button>
              </div>
              <span class="u1-diff-stars" aria-label="${n(o("ui.charSelect.difficulty"))}">${Ia(u.difficulty??1,3)}</span>
            </div>
          </div>

          <div class="u1-char-playstyle-line">${n(u.playstyle??"")}</div>

          <div class="u1-stat-bars ${T.reduceMotion?"reduced":""}">
            <div class="u1-stat-bar-row" style="--bar-delay:0ms">
              <span>${n(o("ui.charSelect.statAttack"))}</span>
              <div class="u1-stat-bar-track"><div class="u1-stat-bar-fill u1-bar-glow" data-stat-bar="attack" data-from="${S.attack}" data-to="${$.attack}" style="width:${S.attack}%"></div></div>
              <span class="u1-stat-bar-val-wrap"><span class="u1-stat-bar-val u1-tabular-num" data-stat-num="attack">${S.attack}</span>${C(y.attack)}</span>
            </div>
            <div class="u1-stat-bar-row" style="--bar-delay:60ms">
              <span>${n(o("ui.charSelect.statSurvive"))}</span>
              <div class="u1-stat-bar-track"><div class="u1-stat-bar-fill u1-bar-glow" data-stat-bar="survive" data-from="${S.survive}" data-to="${$.survive}" style="width:${S.survive}%"></div></div>
              <span class="u1-stat-bar-val-wrap"><span class="u1-stat-bar-val u1-tabular-num" data-stat-num="survive">${S.survive}</span>${C(y.survive)}</span>
            </div>
            <div class="u1-stat-bar-row" style="--bar-delay:120ms">
              <span>${n(o("ui.charSelect.statMobility"))}</span>
              <div class="u1-stat-bar-track"><div class="u1-stat-bar-fill u1-bar-glow" data-stat-bar="mobility" data-from="${S.mobility}" data-to="${$.mobility}" style="width:${S.mobility}%"></div></div>
              <span class="u1-stat-bar-val-wrap"><span class="u1-stat-bar-val u1-tabular-num" data-stat-num="mobility">${S.mobility}</span>${C(y.mobility)}</span>
            </div>
          </div>

          <div class="u1-kit-inline">
            <span class="u1-kit-chip own-sect">${n(o("ui.charSelect.startSkill"))}<strong>${n(v(u.startSkill))}</strong><em class="u1-kit-pwr-tag u1-tabular-num">${k.totalPct}%</em></span>
            <span class="u1-kit-chip own-sect">${n(o("ui.charSelect.sectSkill"))}<strong>${n(v(u.sectSkill))}</strong><em class="u1-kit-pwr-tag u1-tabular-num">${b.totalPct}%</em></span>
            <span class="u1-kit-chip own-sect">${n(o("ui.charSelect.ultimate"))}<strong>${n(v(u.ultimate))}</strong><em class="u1-kit-pwr-tag u1-tabular-num">${A.totalPct}%</em></span>
          </div>
          <div class="u1-char-sect-bonus-line">
            <span>본문 시작 무공·오의·절초·절기 <strong>위력 ${k.totalPct}% (본문 +${k.bonusPct}%)</strong> · 타문·공용 100%</span>
            <button type="button" class="u1-pwr-qbtn" data-action="open-power-help" aria-label="위력 보는 법 도움말">?</button>
          </div>
        </section>

        <div class="u1-dots-row" role="tablist" aria-label="문파 목록">
          ${G}
          <span class="u1-dots-index" aria-live="polite">${c+1}/${d.length}</span>
        </div>

        <footer class="u1-char-cta-bar">
          <button
            type="button"
            class="u1-btn u1-btn-glass u1-char-stage-btn"
            data-action="stage-pick"
            ${p?"":"disabled"}
          >
            <span class="u1-char-stage-label">${n(Oe(e.selectedStageId).replace(/^\d+장\s*/,""))}</span>
            <span class="u1-char-stage-sub">${n(o(`ui.stageSelect.diff.${e.selectedDifficultyId}`))} · 변경</span>
          </button>
          <button
            type="button"
            class="u1-btn u1-btn-sect u1-grow"
            data-action="confirm"
            ${p?"":"disabled"}
          >
            ${p?L("play",18):L("lock",16)}
            <span>${n(o(p?"ui.charSelect.nextCompanion":"ui.charSelect.lockedBtn"))}</span>
          </button>
        </footer>
      </div>
    </div>
  `,ze(i),ne("charselect");const w=T.reduceMotion?150:500,M=["attack","survive","mobility"];window.requestAnimationFrame(()=>{M.forEach((H,ie)=>{const ee=i.querySelector(`[data-stat-bar="${H}"]`),V=i.querySelector(`[data-stat-num="${H}"]`),Q=S[H],ve=$[H],Ce=T.reduceMotion?0:ie*60;ee&&(ee.style.transitionDelay=`${Ce}ms`,ee.style.width=`${ve}%`),V&&(Q===ve?V.textContent=String(ve):window.setTimeout(()=>{V.isConnected&&be({el:V,from:Q,to:ve,durationMs:w,format:Re=>String(Math.round(Re)),scope:"charselect",popOnFinish:!1,sound:"none"})},Ce))})});const j=H=>{const ie=(c+H+d.length)%d.length;s.onSelectCharacter(d[ie].id,H)};i.querySelector('[data-action="prev"]')?.addEventListener("click",()=>j(-1)),i.querySelector('[data-action="next"]')?.addEventListener("click",()=>j(1)),i.querySelector('[data-action="back"]')?.addEventListener("click",s.onBack),i.querySelector('[data-action="mastery"]')?.addEventListener("click",()=>{s.onOpenMastery(u.id)}),i.querySelector('[data-action="open-power-help"]')?.addEventListener("click",H=>{H.stopPropagation(),s.onOpenPowerHelp?.()}),i.querySelector('[data-action="open-sect-manual"]')?.addEventListener("click",H=>{H.stopPropagation(),s.onOpenManual?.(u.id)}),i.querySelector('[data-action="stage-pick"]')?.addEventListener("click",()=>{p&&s.onConfirm(u.id)}),i.querySelector('[data-action="confirm"]')?.addEventListener("click",()=>{p&&s.onQuickStart(u.id)}),i.querySelectorAll("[data-char-id]").forEach(H=>{H.addEventListener("click",()=>{const ie=H.dataset.charId;if(!ie||ie===u.id)return;const V=d.findIndex(Q=>Q.id===ie)>=c?1:-1;s.onSelectCharacter(ie,V)})});const U=H=>{if(!H)return;let ie=null;H.addEventListener("pointerdown",ee=>{ee.target?.closest("button")||(ie=ee.clientX)}),H.addEventListener("pointerup",ee=>{if(ie===null)return;const V=ee.clientX-ie;ie=null,Math.abs(V)>=40&&j(V<0?1:-1)})};U(i.querySelector('[data-ref="swipeZone"]')),U(i.querySelector('[data-ref="swipeLower"]'))}function Vo(i,e,t,a,r){const o=a.characters[i.characterId]??se[i.characterId]??se.huashan,s=Ae.find(S=>S.id===i.stageId)??Ae[0],d=ca(i.stageId,a.stages,a.enemies),c=[];if(e&&e.newlyUnlockedStages.length>0){const S=e.newlyUnlockedStages.map(y=>Oe(y)).join(", ");c.push(`${S} 해금`)}if(e&&e.newlyUnlockedCharacters.length>0){const S=e.newlyUnlockedCharacters.map(y=>a.characters[y]?.sect??se[y]?.sect??y).join(", ");c.push(`새 문파 ${S}`)}if(e&&e.rankedUp){const S=r(`meta.rank.${e.newRankId}`),y=o.masteryTraits?.[e.newRankId];c.push(y?.name?`${S} 돌파 (${y.name})`:`${S} 경지 돌파`)}e&&e.newlyUnlockedCostume2.length>0&&c.push("문파 복장 2번"),i.victory&&c.length===0&&c.push(`${s.order}장 수호 완료`),e?.isNewBestTime&&c.length===0&&c.push(`최고 생존 ${le(i.elapsedSec)}`);const u=Ya(a.meta),p=[];let g=null;for(const S of u){const y=Qa(t,S.id),C=Xi(S,y);if(C!==null)if(t.silver>=C)p.push({name:S.name,cost:C});else{const z=C-t.silver;(!g||z<g.diff)&&(g={name:S.name,diff:z})}}p.sort((S,y)=>S.cost-y.cost);let h="";if(p.length>0){const S=p[0],y=p.length===1?`${S.name} 강화 가능 (보유 ${F(t.silver)}냥)`:`${S.name} 등 ${p.length}종 강화 가능 (보유 ${F(t.silver)}냥)`;h=`
      <button type="button" class="u1-next-row actionable" data-action="training">
        <span class="u1-next-badge ready">${n(r("ui.result.nextTrainReady"))}</span>
        <span class="u1-next-text">${n(y)}</span>
        <span class="u1-next-cta">${n(r("ui.result.goTrainingShort"))}</span>
      </button>
    `}else g&&(h=`
      <div class="u1-next-row">
        <span class="u1-next-badge muted">${n(r("ui.result.nextTrainWait"))}</span>
        <span class="u1-next-text">${n(`${g.name}까지 ${F(g.diff)}냥 남음`)}</span>
      </div>
    `);let f="",x="",v=0;const k=t.clearedStages[i.stageId],b=Is[i.stageId],A=b?a.characters[b]?.sect??se[b]?.sect??"":"",$=s.order<11?s.order+1:null;if(!i.victory&&!k?.cleared){const S=$?A?`${$}장·${A} 해금`:`${$}장 해금`:`${s.order}장 수호 완료`,y=d.find(N=>N.atSec>i.elapsedSec+1),z=d[d.length-1]?.name||s.bossName;if(!y)f=`마두 ${z}의 목전에 다다랐다`,x=`${z} 격파 시 ${S}`,v=92;else{const N=Math.max(1,Math.round(y.atSec-i.elapsedSec)),O=jn(N);if(v=Math.max(5,Math.min(98,Math.round(i.elapsedSec/Math.max(1,y.atSec)*100))),y.kind==="midboss"){const I=y.ordinal===1?"첫 소두목":"둘째 소두목";f=`어둠 너머 ${y.name}의 기척이 가까웠다`,x=`${I}까지 ${O} 남음 (${le(i.elapsedSec)} / ${le(y.atSec)})`}else f=`혈월의 정점, ${y.name}까지 한 걸음`,x=`마두 출현까지 ${O} 남음 · ${S}`}}else{const S=$?Ae.find(M=>M.order===$):null,y=S&&!t.clearedStages[S.id]?.cleared,C=Za(a.meta),N=t.characterMastery[i.characterId]?.score??0,O=dt(N,a.meta),I=C.findIndex(M=>M.id===O.id),P=I>=0&&I<C.length-1?C[I+1]:null,D=k?.clearedDifficulties??[],G=aa(),w=!!t.dailyRecords[G.dateKey]?.cleared;if(y&&S){const M=Object.values(t.clearedStages).filter(j=>j.cleared).length;f=`다음 산문, ${S.name}이 부른다`,x=`${S.order}장 ${S.name} 수호 (${M} / 11장)`,v=Math.round(M/11*100)}else if(P&&P.reqScore-N<=800){const M=r(P.nameKey)||P.fallbackName;f=`${o.sect}의 검기가 새 경지에 닿으려 한다`,x=`${M} 경지까지 ${F(Math.max(1,P.reqScore-N))}점 (${F(N)} / ${F(P.reqScore)})`;const j=Math.max(1,P.reqScore-O.reqScore);v=Math.max(4,Math.min(99,Math.round((N-O.reqScore)/j*100)))}else if(!D.includes("master"))f="더 짙은 혈월 아래 실력을 시험할 때",x=`${s.order}장 고수 난이도 돌파 (은자 +40%)`,v=33;else if(!w)f="오늘 밤 강호의 시험이 열렸다",x=`일일 도전(${G.ruleTitle}) 완료 · 은자 +${G.silverBonusPct}%`,v=0;else if(P){const M=r(P.nameKey)||P.fallbackName;f=`${o.sect} ${M}의 경지를 향해`,x=`경지 점수 ${F(N)} / ${F(P.reqScore)}점`;const j=Math.max(1,P.reqScore-O.reqScore);v=Math.max(4,Math.min(99,Math.round((N-O.reqScore)/j*100)))}else f="생사의 경계에서 이름을 새길 때",x=`${s.order}장 생사 난이도 완주 (은자 +100%)`,v=66}const T=c.length>0?`
        <div class="u1-next-row unlocked">
          <span class="u1-next-badge unlock">${n(r("ui.result.nextUnlockedLabel"))}</span>
          <span class="u1-next-text">${n(c.join(" · "))}</span>
        </div>
      `:"",q=`
    <div class="u1-next-goal-card">
      <div class="u1-next-goal-top">
        <span class="u1-next-badge goal">${n(r("ui.result.nextGoalLabel"))}</span>
        <strong class="u1-next-goal-title">${n(f)}</strong>
      </div>
      <div class="u1-next-goal-cond u1-tabular-num">${n(x)}</div>
      <div class="u1-next-goal-track" aria-hidden="true">
        <div class="u1-next-goal-fill" style="width:${v}%"></div>
      </div>
    </div>
  `;return{html:`
      <section class="u1-next-steps-card" aria-label="${n(r("ui.result.nextStepsTitle"))}">
        <div class="u1-next-steps-title">${n(r("ui.result.nextStepsTitle"))}</div>
        ${T}
        ${h}
        ${q}
      </section>
    `,affordableCount:p.length}}function Ko(i,e,t,a){const r=Za(t.meta),s=i.characterMastery[e]?.score??0,d=dt(s,t.meta),c=r.findIndex(b=>b.id===d.id),u=c>=0&&c<r.length-1?r[c+1]:null,p=a(d.nameKey)||d.fallbackName;let g=100,h=a("ui.result.masteryMax",{cur:p}),f=`${F(s)}점`;if(u){const b=Math.max(1,u.reqScore-d.reqScore);g=Math.max(0,Math.min(100,Math.round((s-d.reqScore)/b*100)));const A=a(u.nameKey)||u.fallbackName;h=a("ui.result.masteryNext",{cur:p,next:A}),f=`${F(s)} / ${F(u.reqScore)}점`}const x=gt(t.characters),v=x.find(b=>!qe(i,b.id));let k="";if(v){const b=v.unlock.type==="clearStage"&&v.unlock.stage?a("ui.charSelect.unlockStage",{stage:Oe(v.unlock.stage)}):a("ui.common.locked"),A=i.unlockedCharacters.length,$=Math.round(A/Math.max(1,x.length)*100);k=`
      <div class="u1-unlock-row">
        <div class="u1-unlock-row-head">
          <span>${n(a("ui.result.nextSectUnlock",{sect:v.sect}))}</span>
          <span class="u1-unlock-meta">${A} / ${x.length} 문파</span>
        </div>
        <div class="u1-unlock-track">
          <div class="u1-unlock-fill sect" style="width:${$}%"></div>
        </div>
        <div class="u1-unlock-hint">${n(b)}</div>
      </div>
    `}return`
    <section class="u1-unlock-card">
      <div class="u1-unlock-card-title">${n(a("ui.result.unlockProgressTitle"))}</div>
      <div class="u1-unlock-row">
        <div class="u1-unlock-row-head">
          <span>${n(h)}</span>
          <span class="u1-unlock-meta">${n(f)} (${g}%)</span>
        </div>
        <div class="u1-unlock-track">
          <div class="u1-unlock-fill" style="width:${g}%"></div>
        </div>
      </div>
      ${k}
    </section>
  `}function Wo(i,e,t,a,r,o,s,d,c,u){ne("result");const p=wt(),g=r.characters[e.characterId]??se[e.characterId]??se.huashan,h=Oe(e.stageId),f=o(`ui.stageSelect.diff.${e.difficultyId}`),x=d||a.profile?.nickname||"",v=Zs(a,x,{characterId:e.characterId,stageId:e.stageId,victory:e.victory,elapsedSec:e.elapsedSec,kills:e.kills}),k=!!(t?.isNewBestTime||t?.isNewBestKills||v.isNewPersonalBest),b=`story.${e.stageId}.outro`,A=o(b),$=e.victory&&A!==b?A:"",T=e.damageBreakdown.reduce((R,Z)=>R+Math.max(0,Z.totalDamage),0),q=[...e.damageBreakdown].sort((R,Z)=>Z.totalDamage-R.totalDamage),S=Math.max(1,q[0]?.totalDamage??1),y=q[0]??null,C=y&&T>0?Math.round(y.totalDamage/T*100):0,z=q.map((R,Z)=>{const ge=T>0?Math.round(R.totalDamage/T*100):0,Se=Math.max(5,Math.round(R.totalDamage/S*100)),Ht=R.evolved?`<span class="u1-path-pill" style="background:rgba(255,126,84,0.22);color:#ffb89c">${n(o("ui.levelup.badgeAwaken"))}</span>`:R.kind==="ultimate"?`<span class="u1-path-pill" style="background:rgba(224,71,66,0.22);color:#ffb4ae">${n(o("ui.hud.ultimate"))}</span>`:`<span style="font-size:11px;color:var(--text-muted)">${R.level}${n(o("ui.common.starSuffix"))}</span>`;return`
        <div class="u1-dmg-row ${Z===0?"top-skill":""}">
          <div class="u1-equip-icon">${ue(R.icon,24)}</div>
          <div style="min-width:0">
            <div style="display:flex;align-items:center;gap:6px">
              <span style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${n(R.name)}</span>
              ${Ht}
            </div>
            <div class="u1-dmg-track">
              <div class="u1-dmg-fill" data-dmg-bar-pct="${Se}" style="width:${p.reduceMotion?Se:0}%"></div>
            </div>
          </div>
          <div class="u1-dmg-right">
            <div class="u1-tabular-num" data-dmg-val="${Math.round(R.totalDamage)}">${ot(R.totalDamage)}</div>
            <div class="u1-dmg-sub">${ge}% · 초당 ${ot(R.dps)}</div>
          </div>
        </div>
      `}).join(""),N=[];if(t?.isNewBestTime&&N.push(o("ui.result.newRecordTime")),t?.isNewBestKills&&N.push(o("ui.result.newRecordKills")),t&&t.newlyUnlockedStages.length>0){const R=t.newlyUnlockedStages.map(Z=>Oe(Z)).join(", ");N.push(`새 장 해금: ${R}`)}if(t&&t.newlyUnlockedCharacters.length>0){const R=t.newlyUnlockedCharacters.map(Z=>r.characters[Z]?.sect??se[Z]?.sect??Z).join(", ");N.push(o("ui.result.newUnlockBanner",{names:R}))}if(t&&t.newlyUnlockedCostume2.length>0&&N.push(o("ui.result.costumeUnlockBanner")),t&&t.rankedUp){const R=o(`meta.rank.${t.newRankId}`);N.push(o("ui.result.rankUpBanner",{rank:R}));const Z=g.masteryTraits?.[t.newRankId];Z?.name&&N.push(o("ui.result.traitUnlockBanner",{name:Z.name,desc:Z.desc??""}))}const O=N.length>0?`<div class="u1-result-celebrate">${N.map(R=>`<div class="u1-celebrate-line">✦ ${n(R)}</div>`).join("")}</div>`:"",I=de(e.characterId,g.color,g.secondaryColor,"avatar",g.name),P=vs(r.meta),D=e.companionId??null,G=D?r.characters[D]??se[D]??null:null;let w="";if(G&&D){const R=ys({...G,id:D},r),Z=de(D,G.color,G.secondaryColor,"avatar",G.name);w=`
      <div class="u1-result-mode-badge ally" style="--ally-color:${n(G.color)}">
        <span class="u1-result-mode-avatar">${Z}</span>
        <span class="u1-result-mode-pill">${n(o("ui.result.modeCompanion"))}</span>
        <strong class="u1-result-mode-name">${n(G.sect)} ${n(G.name)}</strong>
        <span class="u1-result-mode-meta">${n(R.skillName)} · ${P.intervalMin}분마다 합격기</span>
      </div>
    `}else w=`
      <div class="u1-result-mode-badge solo">
        <span class="u1-result-mode-pill solo">${n(o("ui.result.modeSolo"))}</span>
        <span class="u1-result-mode-meta">본문 무공 집중 · 전부 위력 150%</span>
      </div>
    `;const M=[];v.fastestClearRank!==null&&M.push(`장 최단 돌파 ${v.fastestClearRank}위`),v.bestTimeRank!==null&&M.push(`최고 생존 ${v.bestTimeRank}위`),v.mostKillsRank!==null&&M.push(`최다 처치 ${v.mostKillsRank}위`);const j=k||M.length>0?`
      <div class="u1-result-rank-card u1-res-stagger ${k?"is-best":""}" style="--u1-stagger-i:1">
        ${k?`<div class="u1-result-pb-banner ${p.reduceMotion?"":"has-sheen"}">${L("trophy",15)}<span>${n(o("ui.result.personalBestBanner"))}</span></div>`:""}
        <div class="u1-result-rank-row">
          <div class="u1-result-rank-info">
            <span class="u1-result-rank-label">${n(o("ui.result.localRankLabel"))}</span>
            <strong class="u1-result-rank-values">${M.length>0?M.map(R=>`<span class="u1-nowrap-seg">${n(R)}</span>`).join('<span class="u1-seg-dot" aria-hidden="true">·</span>'):`<span class="u1-nowrap-seg">${n(`총 ${v.totalLocalRuns}판 기록`)}</span>`}</strong>
          </div>
          ${s.onRanking?`<button type="button" class="u1-btn u1-btn-glass u1-result-rank-btn" data-action="ranking">${L("trophy",13)}<span>${n(o("ui.ranking.title"))}</span></button>`:""}
        </div>
      </div>
    `:"",U=!e.victory&&c&&Number.isFinite(c.hpPct)&&c.hpPct>0&&c.hpPct<100,H=U?Math.max(1,Math.min(99,Math.round(c.hpPct))):0,ie=U?`
      <div class="u1-boss-closecall u1-res-stagger" style="--u1-stagger-i:1" role="status">
        <div class="u1-boss-closecall-head">
          <span class="u1-boss-closecall-name">${n(c.name)} 남은 체력</span>
          <strong class="u1-boss-closecall-pct u1-tabular-num" data-ref="bossClosePct">아깝다 ${H}%</strong>
        </div>
        <div class="u1-boss-closecall-track">
          <div class="u1-boss-closecall-fill" data-ref="bossCloseFill" style="width:${p.reduceMotion?H:100}%"></div>
        </div>
      </div>
    `:"",ee=Math.max(0,Math.round(e.silverEarned)),V=!D&&P.silverPct>0?P.silverPct:0,Q=V>0&&ee>0?Math.max(1,Math.round(ee/(1+V/100))):ee,ve=V>0&&ee>0?`<em class="u1-silver-bonus-chip" data-ref="silverBonusChip">+${V}%</em>`:"",Ce=Math.max(0,Math.round(t?.masteryGained??0)),Re=Ce>0?`<span class="u1-metric-sub-xp u1-tabular-num" data-ref="metricMasteryGain">+${F(Ce)} 숙련</span>`:"",Ot=e.victory?"승":"패",ye=`<div class="u1-result-stamp ${e.victory?"win":"lose"}" aria-hidden="true">${Ot}</div>`,He=e.victory?"":'<div class="u1-ink-splatter-bg" aria-hidden="true"></div>',we=Math.max(0,Math.floor(e.maxCombo??0)),Pe=Math.max(0,Math.round(e.damageTaken??0)),K=Vo(e,t,a,r,o),W=Ko(a,e.characterId,r,o);i.innerHTML=`
    <div class="u1-screen u1-modern-bg u1-result-screen ${e.victory?"victory":"defeat"} ${p.reduceMotion?"u1-motion-reduced":""}" data-ref="resultRoot">
      <div class="u1-result-rays" aria-hidden="true"></div>
      ${He}

      <header class="u1-result-hero u1-res-stagger" style="--u1-stagger-i:0">
        ${ye}
        <span class="u1-result-tag">${n(h)} · ${n(f)}${x?` · ${n(x)}`:""}</span>
        <div class="u1-result-head-flex">
          <div class="u1-result-avatar-wrap">${I}</div>
          <div style="text-align:left;min-width:0">
            <h2 class="u1-result-title">${n(e.victory?o("ui.result.victoryTitle"):o("ui.result.defeatTitle"))}</h2>
            <div class="u1-result-sub">${n(`${g.sect} ${g.name} · `)}${n(e.victory?o("ui.result.victorySub"):o("ui.result.defeatSub"))}</div>
          </div>
        </div>
        ${w}
        ${$?`<p class="u1-result-outro">“${n($)}”</p>`:""}
      </header>

      <div class="u1-scroll-body">
        ${ie}
        ${j}
        ${O}

        <div class="u1-result-metrics u1-res-stagger" style="--u1-stagger-i:2">
          <div class="u1-metric-card ${t?.isNewBestTime?"new-record":""}">
            <span class="u1-metric-k">${n(o("ui.result.survivalTime"))}${t?.isNewBestTime?' <em class="u1-new-rec-chip">신기록!</em>':""}</span>
            <span class="u1-metric-v u1-tabular-num" data-ref="metricTime">${le(e.elapsedSec)}</span>
          </div>
          <div class="u1-metric-card ${t?.isNewBestKills?"new-record":""}">
            <span class="u1-metric-k">${n(o("ui.result.kills"))}${t?.isNewBestKills?' <em class="u1-new-rec-chip">신기록!</em>':""}</span>
            <span class="u1-metric-v u1-tabular-num" data-ref="metricKills">${F(e.kills)}</span>
          </div>
          <div class="u1-metric-card u1-silver-wallet-card" data-ref="silverWalletCard">
            <span class="u1-metric-k">${n(o("ui.result.silver"))} ${ve}</span>
            <span class="u1-metric-v silver u1-tabular-num" data-ref="metricSilver">+${F(ee)}${n(o("ui.common.silverUnit"))}</span>
          </div>
          <div class="u1-metric-card">
            <span class="u1-metric-k">${n(o("ui.result.levelReached"))}</span>
            <span class="u1-metric-v u1-tabular-num" data-ref="metricLevel">${n(o("ui.common.levelPrefix"))} ${e.level}</span>
            ${Re}
          </div>
        </div>

        <div class="u1-res-stagger" style="--u1-stagger-i:3">${K.html}</div>

        <!-- U1_5 Run Summary Card: Top Skill / Max Combo / Damage Taken -->
        <section class="u1-summary-strip u1-res-stagger" style="--u1-stagger-i:4" aria-label="${n(o("ui.result.summaryTitle"))}">
          <div class="u1-summary-cell">
            <span class="u1-summary-k">${n(o("ui.result.bestSkill"))}</span>
            <span class="u1-summary-v">${y?n(y.name):"-"}</span>
            <span class="u1-summary-sub">${y?`${C}%`:""}</span>
          </div>
          <div class="u1-summary-cell">
            <span class="u1-summary-k">${n(o("ui.result.maxCombo"))}</span>
            <span class="u1-summary-v u1-tabular-num" data-ref="metricCombo">${F(we)}</span>
            <span class="u1-summary-sub">${n(o("ui.hud.comboUnit"))}</span>
          </div>
          <div class="u1-summary-cell">
            <span class="u1-summary-k">${n(o("ui.result.damageTaken"))}</span>
            <span class="u1-summary-v u1-tabular-num" data-ref="metricDmgTaken">${F(Pe)}</span>
            <span class="u1-summary-sub">체력</span>
          </div>
        </section>

        <div class="u1-res-stagger" style="--u1-stagger-i:5">${W}</div>

        <section class="u1-dmg-card u1-res-stagger" style="--u1-stagger-i:6">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <span style="font-size:13px;font-weight:800;color:#fff">${n(o("ui.result.damageTableTitle"))}</span>
            <span class="u1-tabular-num" data-ref="metricTotalDmg" style="font-size:11px;font-weight:700;color:var(--text-muted)">총 ${ot(T)}</span>
          </div>
          ${z}
        </section>

        <div class="u1-result-ver-corner">
          <span class="u1-result-cloud-badge" data-ref="resultCloudBadge" style="display:none"></span>
          <button type="button" class="u1-result-ver-btn u1-tabular-num" data-action="open-changelog" aria-label="판본 바뀐 점 보기">
            ${n(Ge().version)}${Ge().label?` · ${n(Ge().label)}`:""}
          </button>
        </div>
      </div>

      <footer class="u1-sticky-bottom u1-result-cta-stack u1-res-stagger" style="--u1-stagger-i:7">
        <button type="button" class="u1-btn u1-btn-cta u1-result-primary-cta" data-action="retry">
          ${L("play",20)}
          <span>${n(o("ui.result.oneMore"))}</span>
        </button>
        <div class="u1-result-secondary-row">
          <button type="button" class="u1-btn u1-btn-glass" data-action="training" style="position:relative">
            ${L("training",16)}
            <span>${n(o("ui.result.goTraining"))}</span>
            ${K.affordableCount>0?'<span class="u1-btn-badge-dot" aria-label="강화 가능"></span>':""}
          </button>
          <button type="button" class="u1-btn u1-btn-glass" data-action="title">
            <span>${n(o("ui.result.goTitle"))}</span>
          </button>
        </div>
      </footer>
    </div>
  `,ze(i),Xe(i);const $e=i.querySelector('[data-ref="resultRoot"]'),Je=i.querySelector('[data-ref="metricTime"]'),J=i.querySelector('[data-ref="metricKills"]'),ce=i.querySelector('[data-ref="metricSilver"]'),te=i.querySelector('[data-ref="silverWalletCard"]'),Le=i.querySelector('[data-ref="silverBonusChip"]'),ke=i.querySelector('[data-ref="metricLevel"]'),De=i.querySelector('[data-ref="metricMasteryGain"]'),re=i.querySelector('[data-ref="metricCombo"]'),_e=i.querySelector('[data-ref="metricDmgTaken"]'),pe=i.querySelector('[data-ref="metricTotalDmg"]'),Me=i.querySelector('[data-ref="bossCloseFill"]'),Ve=i.querySelector('[data-ref="bossClosePct"]'),et=o("ui.common.silverUnit"),kt=o("ui.common.levelPrefix");Je&&e.elapsedSec>0&&be({el:Je,from:0,to:e.elapsedSec,durationMs:920,delayMs:180,format:R=>le(R),scope:"result",sound:"tickAndConfirm"}),J&&e.kills>0&&be({el:J,from:0,to:e.kills,durationMs:1050,delayMs:260,format:R=>F(Math.round(R)),scope:"result",sound:"tickAndConfirm"}),ce&&ee>0?(Tn({el:ce,baseTo:Q,finalTo:ee,badgeEl:Le,baseDurationMs:820,bonusDurationMs:480,delayMs:320,format:R=>`+${F(Math.round(R))}${et}`,scope:"result"}),$e&&te&&An($e,te,Math.min(11,Math.max(6,Math.round(ee/45))),"result")):Le&&Le.classList.add("shown"),ke&&e.level>1&&be({el:ke,from:1,to:e.level,durationMs:820,delayMs:360,format:R=>`${kt} ${Math.max(1,Math.round(R))}`,scope:"result",sound:"confirmOnly"}),De&&Ce>0&&be({el:De,from:0,to:Ce,durationMs:860,delayMs:420,format:R=>`+${F(Math.round(R))} 숙련`,scope:"result",popOnFinish:!1,sound:"none"}),re&&we>0&&be({el:re,from:0,to:we,durationMs:900,delayMs:440,format:R=>F(Math.round(R)),scope:"result",sound:"confirmOnly"}),_e&&Pe>0&&be({el:_e,from:0,to:Pe,durationMs:940,delayMs:480,format:R=>F(Math.round(R)),scope:"result",sound:"none"}),pe&&T>0&&be({el:pe,from:0,to:T,durationMs:960,delayMs:520,format:R=>`총 ${ot(Math.round(R))}`,scope:"result",popOnFinish:!1,sound:"none"}),i.querySelectorAll("[data-dmg-val]").forEach((R,Z)=>{const ge=Number(R.dataset.dmgVal||"0");ge>0&&be({el:R,from:0,to:ge,durationMs:880,delayMs:520+Z*55,format:Se=>ot(Math.round(Se)),scope:"result",popOnFinish:!1,sound:"none"})});const tt=i.querySelectorAll("[data-dmg-bar-pct]");!p.reduceMotion&&tt.length>0&&Dt({scope:"result",durationMs:780,delayMs:520,onStep:R=>{const Z=qa(R);tt.forEach(ge=>{const Se=Number(ge.dataset.dmgBarPct||"0");ge.style.width=`${(Se*Z).toFixed(1)}%`})},onFinish:()=>{tt.forEach(R=>{R.style.width=`${R.dataset.dmgBarPct||"0"}%`})}}),U&&Me&&Ve&&!p.reduceMotion&&Dt({scope:"result",durationMs:980,delayMs:240,onStep:R=>{const Z=qa(R),ge=100-(100-H)*Z;Me.style.width=`${ge.toFixed(1)}%`,Ve.textContent=`아깝다 ${Math.max(H,Math.round(ge))}%`},onFinish:()=>{Me.style.width=`${H}%`,Ve.textContent=`아깝다 ${H}%`}}),e.victory&&$e&&Rn($e,18,"result"),$e&&(qt("result",()=>{$e.classList.add("u1-motion-skipped"),tt.forEach(R=>{R.style.width=`${R.dataset.dmgBarPct||"0"}%`}),Me&&(Me.style.width=`${H}%`),Ve&&(Ve.textContent=`아깝다 ${H}%`)}),$e.addEventListener("pointerdown",R=>{if(!us("result"))return;const Z=R.target;ea("result"),(!Z||!Z.closest("button"))&&R.stopPropagation()},{capture:!0})),i.querySelector('[data-action="retry"]')?.addEventListener("click",()=>{ne("result"),s.onRetry()}),i.querySelectorAll('[data-action="training"]').forEach(R=>{R.addEventListener("click",()=>{ne("result"),s.onTraining()})}),i.querySelector('[data-action="title"]')?.addEventListener("click",()=>{ne("result"),s.onTitle()}),i.querySelector('[data-action="ranking"]')?.addEventListener("click",()=>{ea("result"),s.onRanking?.()}),i.querySelector('[data-action="open-changelog"]')?.addEventListener("click",()=>{ea("result"),s.onOpenChangelog?.()});const Te=i.querySelector('[data-ref="resultCloudBadge"]');if(Te){const R=()=>{if(!Te.isConnected)return;const Z=u??{mode:"guest"},ge=ss(Z);Z.mode==="google"&&ge.saveOk?(Te.style.display="inline-flex",Te.className="u1-result-cloud-badge ok",Te.title=ge.saveText,Te.innerHTML=`${Ei(13)}<span>저장됨</span>`):ge.saveIsError?(Te.style.display="inline-flex",Te.className="u1-result-cloud-badge err",Te.title=ge.saveText,Te.innerHTML=`${Ei(13)}<span>저장 실패</span>`):Te.style.display="none"};R(),window.setTimeout(R,650),window.setTimeout(R,1800),window.setTimeout(R,3600)}}const Yo=["normal","master","lethal"];function Qo(i){return i<=3?1:i<=7?2:3}function Zo(i,e,t){const a=e?e.startsWith("boss_")?e:`boss_${e}`:null,r=a?vt(`${a}_face`)??vt(a)??(e?vt(e):null):null,o=i===11?"#ff4a42":t?"#e56b60":"#7b87a8";let s="";switch(i){case 1:s=`<path d="M5 17 Q20 8 35 17 Q20 20 5 17 Z" fill="#0d0f1a"/><path d="M13 19 L27 19 L29 36 L11 36 Z" fill="#0d0f1a"/><path d="M28 14 L36 30" stroke="${o}" stroke-width="2.2" stroke-linecap="round"/>`;break;case 2:s=`<path d="M11 9 Q20 6 29 9 L31 24 Q20 35 9 24 Z" fill="#0d0f1a"/><path d="M14 17 Q16.5 15 19 17 M21 17 Q23.5 15 26 17" stroke="${o}" stroke-width="1.8" fill="none"/><path d="M15 25 Q20 28 25 25" stroke="${o}" stroke-width="1.6" fill="none"/>`;break;case 3:s=`<path d="M11 8 L15 15 L25 15 L29 8 L28 19 L34 36 L6 36 L12 19 Z" fill="#0d0f1a"/><circle cx="16.5" cy="20" r="1.7" fill="${o}"/><circle cx="23.5" cy="20" r="1.7" fill="${o}"/>`;break;case 4:s=`<circle cx="14" cy="14" r="4.5" fill="#0d0f1a"/><path d="M7 36 L10 20 L18 20 L20 36 Z" fill="#0d0f1a"/><circle cx="26" cy="14" r="4.5" fill="#171b2d"/><path d="M20 36 L22 20 L30 20 L33 36 Z" fill="#171b2d"/><path d="M20 8 L20 35" stroke="${o}" stroke-width="1.4" stroke-dasharray="2 2"/>`;break;case 5:s='<path d="M20 7 Q30 10 30 23 L33 36 L7 36 L10 23 Q10 10 20 7 Z" fill="#0d0f1a"/><circle cx="20" cy="21" r="3.2" fill="#4ade80" opacity="0.88"/>';break;case 6:s='<rect x="10" y="9" width="20" height="4.5" rx="1.5" fill="#0d0f1a"/><path d="M13 13.5 L27 13.5 L31 36 L9 36 Z" fill="#0d0f1a"/><rect x="18.2" y="13.5" width="3.6" height="10" rx="1" fill="#fbbf24"/>';break;case 7:s=`<path d="M20 20 C13 9 4 11 7 20 C9 25 14 25 20 23 C26 25 31 25 33 20 C36 11 27 9 20 20 Z" fill="#0d0f1a"/><path d="M17 24 L11 35 L20 30 L29 35 L23 24 Z" fill="#0d0f1a"/><circle cx="20" cy="18" r="2.2" fill="${o}"/>`;break;case 8:s=`<path d="M15 8 Q28 20 15 32" stroke="#0d0f1a" stroke-width="3.2" fill="none" stroke-linecap="round"/><line x1="15" y1="9" x2="15" y2="31" stroke="rgba(255,255,255,0.45)" stroke-width="1.2"/><line x1="8" y1="20" x2="33" y2="20" stroke="${o}" stroke-width="2"/><polygon points="35,20 30,17 30,23" fill="${o}"/>`;break;case 9:s=`<circle cx="20" cy="11" r="4.5" fill="#0d0f1a"/><path d="M4 22 Q20 14 36 22 L33 36 L7 36 Z" fill="#0d0f1a"/><path d="M15 24 L25 24" stroke="${o}" stroke-width="2" stroke-linecap="round"/>`;break;case 10:s=`<path d="M12 11 L20 16 L28 11 L32 36 L8 36 Z" fill="#0d0f1a"/><circle cx="20" cy="12" r="3.8" fill="#0d0f1a"/><line x1="31" y1="6" x2="31" y2="36" stroke="${o}" stroke-width="2"/>`;break;default:s='<circle cx="20" cy="18" r="13" fill="#e03a34" opacity="0.45"/><path d="M9 14 L14 9 L20 13 L26 9 L31 14 L29 22 L35 36 L5 36 L11 22 Z" fill="#0b0812"/><circle cx="16.5" cy="19.5" r="1.8" fill="#ffe08a"/><circle cx="23.5" cy="19.5" r="1.8" fill="#ffe08a"/>';break}const d=r?`<img class="u1-stage-boss-img" src="${n(r)}" alt="" decoding="async" loading="lazy"/>`:"";return`
    <div class="u1-stage-boss-chip ${i===11?"finale":""}" aria-hidden="true">
      <svg viewBox="0 0 40 40" class="u1-stage-boss-svg">
        <defs>
          <radialGradient id="sbBg${i}" cx="50%" cy="38%" r="60%">
            <stop offset="0%" stop-color="${o}" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#0b0e1a" stop-opacity="0.96"/>
          </radialGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill="url(#sbBg${i})"/>
        ${s}
      </svg>
      ${d}
    </div>
  `}function Xo(i,e,t,a,r,o,s,d){const c=fs(t.stages),u=c.find(y=>y.id===r)??c[0],p=t.characters[a]??se[a],g=p?.color??"#e58aa5",h=ut(g,.34),f=yt(g),x=Nt(),v=c.filter(y=>e.clearedStages[y.id]?.cleared).length,b=yi(e,u.order,t.stages[u.id]),A=Yo.map(y=>`
      <button type="button" class="u1-seg-pill-btn ${y===o?"active":""}" data-diff-id="${y}">
        ${n(s(`ui.stageSelect.diff.${y}`))}
      </button>
    `).join(""),$=c.map((y,C)=>{const z=t.stages[y.id],N=yi(e,y.order,z),O=e.clearedStages[y.id],I=y.id===u.id,P=Math.round(y.durationSec/60),D=Qo(y.order),G=O?.clearedDifficulties?.length??(O?.cleared?1:0),w=C%2===1?"bend-right":"bend-left",M=y.order===11,j=O?.cleared?L("check",13):N?String(y.order):L("lock",11);let U="";O?.cleared?U=`<span class="u1-path-pill cleared">${n(s("ui.common.cleared"))} ${Ia(G,3)}</span>`:N?U=`<span class="u1-path-pill u1-tier-stars" aria-label="위험도">${Ia(D,3)}</span>`:U=`<span class="u1-path-pill">${n(s("ui.common.locked"))}</span>`;let H="";if(!N&&y.order>1){const we=`ch${String(y.order-1).padStart(2,"0")}`,Pe=Oe(we),K=e.clearedStages[we],W=c[y.order-2]?.durationSec??600,$e=K&&K.bestTimeSec>0?` (최고 ${le(K.bestTimeSec)} / ${le(W)})`:"";H=`<div class="u1-path-lock-note">${n(`${Pe}에서 새벽까지 버티면 해금${$e}`)}</div>`}const ie=O&&O.bestTimeSec>0?`<div class="u1-path-best">${n(s("ui.common.bestRecord"))} ${le(O.bestTimeSec)} · ${n(s("ui.hud.kills"))} ${F(O.bestKills)}</div>`:H,ee=z?.boss,V=ee&&t.enemies[ee]?.name||y.bossName,Q=Zo(y.order,ee,N),ve=Be(`${y.id}_thumb`)??Be(`${y.id}_1`),Ce=`<div class="u1-path-card-art${ve?" loaded":""}" data-story-art="${n(y.id)}"${ve?` style="background-image:url('${n(ve)}')"`:""} aria-hidden="true"></div>`,Re=M?`<div class="u1-finale-crown-badge">${n(s("ui.stageSelect.finaleBadge"))}</div>`:"",He=`<div class="u1-path-schedule" aria-label="등장 시간표">${ca(y.id,t.stages,t.enemies).map(we=>{const Pe=Math.floor(we.atSec/60),K=String(we.atSec%60).padStart(2,"0"),W=we.kind==="boss"?"마두":"소두목";return`<div class="u1-sched-row ${we.kind==="boss"?"boss":"mid"}"><em class="u1-sched-time u1-tabular-num">${Pe}:${K}</em><span class="u1-sched-role">${W}</span><span class="u1-sched-name">${n(we.name)}</span></div>`}).join("")}</div>`;return`
        <div class="u1-path-node-wrap ${w} ${M?"finale":""} ${I?"selected":""} ${O?.cleared?"cleared":""} ${N?"":"locked"}">
          <div class="u1-path-dot">${j}</div>
          <button type="button" class="u1-path-card${ve?" has-story-art":""}" data-stage-id="${n(y.id)}" aria-current="${I?"true":"false"}">
            ${Ce}
            ${Re}
            <div class="u1-path-card-body">
              ${Q}
              <div class="u1-path-card-copy">
                <div class="u1-path-card-head">
                  <span class="u1-path-title">${y.order}장 · ${n(y.name)}</span>
                  ${U}
                </div>
                <div class="u1-path-story">${n(y.storyLine)}</div>
                <div class="u1-path-meta">
                  <span>${n(s("ui.stageSelect.bossLabel"))} ${n(V)}</span>
                  <span>${P}${n(s("ui.common.minUnit"))}</span>
                  <span>${n(y.guardianSect)}</span>
                </div>
                ${He}
                ${ie}
              </div>
            </div>
          </button>
        </div>
      `}).join(""),T=b?`${u.order}장 · ${s("ui.stageSelect.startRun")}`:`${u.order-1}장에서 새벽까지 버티면 해금`,q=i.querySelector(".u1-scroll-body")?.scrollTop??0;i.innerHTML=`
    <div
      class="u1-screen u1-modern-bg"
      style="--sect-color:${n(g)};--sect-glow:${h};--sect-contrast:${f}"
    >
      <header class="u1-topbar">
        <button type="button" class="u1-icon-circle-btn" data-action="back" aria-label="${n(s("ui.common.back"))}">
          ${L("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${n(s("ui.stageSelect.heading"))}</div>
          <div class="u1-topbar-sub">${n(x?"전 산문 개방 (11/11장)":s("ui.stageSelect.mapProgress",{cleared:v,total:c.length}))}</div>
        </div>
        ${p?`<span class="u1-silver-chip" style="color:${n(g)}">${n(p.name)}</span>`:'<span style="width:48px"></span>'}
      </header>

      <div class="u1-seg-pill" role="radiogroup" aria-label="${n(s("ui.stageSelect.difficultyLabel"))}">
        ${A}
      </div>
      <div class="u1-diff-caption">${n(s(`ui.stageSelect.diffDesc.${o}`))}</div>

      <div class="u1-scroll-body">
        <div class="u1-path-list u1-road-map">${$}</div>
      </div>

      <footer class="u1-sticky-bottom">
        <button type="button" class="u1-btn u1-btn-cta u1-grow" data-action="start" ${b?"":"disabled"}>
          ${L("play",18)}
          <span>${n(T)}</span>
        </button>
      </footer>
    </div>
  `;const S=i.querySelector(".u1-scroll-body");S&&(q>0?S.scrollTop=q:u.order>=5&&window.requestAnimationFrame(()=>{i.querySelector('[aria-current="true"]')?.scrollIntoView({block:"center"})})),i.querySelectorAll(".u1-stage-boss-img").forEach(y=>{const C=y.closest(".u1-stage-boss-chip"),z=()=>{y.classList.add("loaded"),C?.classList.add("has-real-portrait")};y.addEventListener("load",z),y.addEventListener("error",()=>y.remove()),y.complete&&y.naturalWidth>0&&z()}),pt(()=>{i.isConnected&&i.querySelectorAll("[data-story-art]").forEach(y=>{if(y.classList.contains("loaded"))return;const C=y.dataset.storyArt;if(!C)return;const z=Be(`${C}_thumb`)??Be(`${C}_1`);z&&(y.style.backgroundImage=`url("${z}")`,y.classList.add("loaded"),y.closest(".u1-path-card")?.classList.add("has-story-art"))})}),i.querySelectorAll("[data-diff-id]").forEach(y=>{y.addEventListener("click",()=>{const C=y.dataset.diffId;C&&d.onSelectDifficulty(C)})}),i.querySelectorAll("[data-stage-id]").forEach(y=>{y.addEventListener("click",()=>{const C=y.dataset.stageId;C&&d.onSelectStage(C)})}),i.querySelector('[data-action="back"]')?.addEventListener("click",d.onBack),i.querySelector('[data-action="start"]')?.addEventListener("click",()=>{b&&d.onStartRun(u.id,o)})}const Jo=["full","reduced","off"],er=["auto","low","medium","high"],tr=["normal","large","xlarge"],ar=["low","normal","high"],Wa=[{id:"red",hex:"#e54840"},{id:"orange",hex:"#ff8c24"},{id:"cyan",hex:"#22d3ee"},{id:"yellow",hex:"#facc15"}];class ir{el;t;callbacks;openState=!1;allowReset=!1;confirmReset=!1;importDrawerOpen=!1;statusNotice="";statusIsError=!1;accountState=ia();couponDraft="";couponSubmitting=!1;couponError="";couponRewards=[];couponFailStreak=0;couponLockUntil=0;couponLockTimer=null;couponHistory=[];vvHandler=null;settings=null;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="42",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",a=>{a.target===this.el&&this.callbacks.onClose()})}isOpenModal(){return this.openState}open(e,t){this.openState=!0,this.allowReset=t,this.confirmReset=!1,this.importDrawerOpen=!1,this.statusNotice="",this.statusIsError=!1,this.accountState=ia(this.callbacks.getAuthInfo?.().session.displayName||""),this.couponError="",this.couponRewards=[],this.couponSubmitting=!1,this.couponHistory=as(),this.settings=Ue({...e}),this.el.style.display="flex",this.attachVisualViewport(),this.startLockCountdownIfNeeded(),this.render()}refreshAuth(){if(!this.openState)return;const e=this.callbacks.getAuthInfo?.();e&&!this.accountState.nickEditing&&(this.accountState.nickDraft=e.session.displayName||""),this.render()}syncSettings(e){this.settings=Ue({...e}),this.openState&&this.render()}close(){this.openState&&(ne("coupon"),this.clearLockTimer(),this.detachVisualViewport(),this.el.style.removeProperty("--u1-kb-pad"),this.openState=!1,this.confirmReset=!1,this.importDrawerOpen=!1,this.statusNotice="",this.el.style.display="none",this.el.innerHTML="")}clearLockTimer(){this.couponLockTimer!==null&&(window.clearInterval(this.couponLockTimer),this.couponLockTimer=null)}getCouponLockRemainSec(){return Math.max(0,Math.ceil((this.couponLockUntil-Date.now())/1e3))}startLockCountdownIfNeeded(){this.clearLockTimer(),!(this.getCouponLockRemainSec()<=0)&&(this.couponLockTimer=window.setInterval(()=>{if(!this.openState){this.clearLockTimer();return}const e=this.getCouponLockRemainSec(),t=this.el.querySelector('[data-ref="couponError"]');e<=0?(this.clearLockTimer(),this.couponFailStreak=0,this.couponError="",this.render()):t&&(t.textContent=this.t("ui.coupon.errLocked",{sec:e}))},500))}attachVisualViewport(){this.detachVisualViewport();const e=window.visualViewport;if(!e)return;const t=()=>{if(!this.openState)return;const a=Math.max(0,window.innerHeight-e.height-e.offsetTop);a>80?this.el.style.setProperty("--u1-kb-pad",`${Math.round(a+12)}px`):this.el.style.removeProperty("--u1-kb-pad")};this.vvHandler=t,e.addEventListener("resize",t)}detachVisualViewport(){const e=window.visualViewport;e&&this.vvHandler&&e.removeEventListener("resize",this.vvHandler),this.vvHandler=null}updateSetting(e){this.settings&&(this.settings=Ue({...this.settings,...e}),this.callbacks.onChange({...this.settings}),this.render())}render(){if(!this.settings)return;const e=this.settings,t=this.t,a=Jo.map(w=>`
        <button type="button" class="u1-mini-seg-btn ${e.screenShake===w?"active":""}" data-shake="${w}">
          ${n(t(`ui.settings.shake.${w}`))}
        </button>
      `).join(""),r=er.map(w=>`
        <button type="button" class="u1-mini-seg-btn ${e.quality===w?"active":""}" data-quality="${w}">
          ${n(t(`ui.settings.quality.${w}`))}
        </button>
      `).join(""),o=tr.map(w=>`
        <button type="button" class="u1-mini-seg-btn ${e.textScale===w?"active":""}" data-text-scale="${w}">
          ${n(t(`ui.settings.textScale.${w}`))}
        </button>
      `).join(""),s=ar.map(w=>`
        <button type="button" class="u1-mini-seg-btn ${e.swipeDashSensitivity===w?"active":""}" data-swipe-sens="${w}" ${e.swipeDashEnabled?"":"disabled"}>
          ${n(t(`ui.settings.swipeSens.${w}`))}
        </button>
      `).join(""),d=Wa.map(w=>`
        <button
          type="button"
          class="u1-rim-swatch-btn ${e.colorblindEnemyRim===w.id?"active":""}"
          data-enemy-rim="${w.id}"
          aria-pressed="${e.colorblindEnemyRim===w.id}"
        >
          <span class="u1-rim-dot" style="background:${w.hex};box-shadow:0 0 8px ${w.hex}"></span>
          <span>${n(t(`ui.settings.rim.${w.id}`))}</span>
        </button>
      `).join(""),c=Do(),u=Ka(),p=$s(),g=this.callbacks.onOpenHelp?`
        <div class="u1-section-label">${n(t("ui.settings.helpSection"))}</div>
        <div class="u1-save-btn-row">
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="open-help">
            ${L("records",15)}
            <span>${n(t("ui.settings.openHelp"))}</span>
          </button>
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="open-credits">
            ${L("trophy",15)}
            <span>${n(t("ui.settings.openCredits"))}</span>
          </button>
        </div>
      `:"",h=`
      <div class="u1-section-label">${n(t("ui.settings.pwaSection"))}</div>
      <div class="u1-save-btn-row">
        <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="fullscreen">
          ${L("fullscreen",16)}
          <span>${n(t(c?"ui.settings.exitFullscreen":"ui.settings.fullscreen"))}</span>
        </button>
        ${u?`<button type="button" class="u1-btn u1-btn-sect u1-compact-btn" data-action="install-pwa">
                 ${L("download",16)}
                 <span>${n(t("ui.settings.installApp"))}</span>
               </button>`:""}
      </div>
      ${p?"":`<div class="u1-pwa-guide-line">${n(t(u?"ui.pwa.installHintPrompt":"ui.pwa.installHintManual"))}</div>`}
    `,f=this.importDrawerOpen?`
        <div class="u1-import-drawer">
          <div class="u1-setting-desc" style="margin-bottom:6px">${n(t("ui.settings.importHint"))}</div>
          <div class="u1-save-btn-row" style="margin-bottom:6px">
            <label class="u1-btn u1-btn-glass u1-compact-btn" style="cursor:pointer">
              ${L("upload",15)}
              <span>${n(t("ui.settings.importFile"))}</span>
              <input type="file" accept=".json,application/json" data-ref="importFile" style="display:none"/>
            </label>
          </div>
          <textarea class="u1-save-textarea" data-ref="importText" rows="3" placeholder="내보낸 저장 기록을 여기에 붙여 넣으시오"></textarea>
          <button type="button" class="u1-btn u1-btn-sect u1-compact-btn" style="width:100%;margin-top:6px" data-action="apply-import">
            <span>${n(t("ui.settings.importApply"))}</span>
          </button>
        </div>
      `:"",x=this.callbacks.getAuthInfo?.(),v={mode:"guest",displayName:t("ui.settings.accountGuest")},k=`
      <div class="u1-section-label">${n(t("ui.settings.accountSection")||"계정")}</div>
      ${ns(x?.session??v,x?.config,this.accountState,t,{onLinkGoogle:this.callbacks.onLinkGoogle,onSignOut:this.callbacks.onSignOut,onChangeNickname:this.callbacks.onChangeNickname})}
    `,b=this.getCouponLockRemainSec(),A=b>0,$=A?t("ui.coupon.errLocked",{sec:b}):this.couponError,T=w=>{try{const M=new Date(w);return`${String(M.getMonth()+1).padStart(2,"0")}.${String(M.getDate()).padStart(2,"0")}`}catch{return"--.--"}},q=this.couponRewards.length>0?`
          <div class="u1-coupon-reward-card" role="status" data-ref="couponRewardCard">
            <div class="u1-coupon-reward-head">
              ${L("trophy",15)}
              <span>${n(t("ui.coupon.rewardTitle"))}</span>
            </div>
            <div class="u1-coupon-reward-items">
              ${this.couponRewards.map((w,M)=>{const j=w.type==="silver"||w.type==="gold",U=w.type==="reroll"||w.type==="rerollTicket",H=L(j?"silver":U?"reroll":"check",18),ie=w.label?w.label:j?"은자":U?"새로고침권":w.type,ee=j?"냥":U?"장":"";return`
                    <div class="u1-coupon-reward-pill">
                      <span class="u1-coupon-reward-ico">${H}</span>
                      <span class="u1-coupon-reward-k">${n(ie)}</span>
                      <strong class="u1-coupon-reward-v u1-tabular-num" data-coupon-count="${M}" data-coupon-target="${w.amount}" data-coupon-unit="${n(ee)}">+${F(w.amount)}${n(ee)}</strong>
                    </div>
                  `}).join("")}
            </div>
          </div>
        `:"",S=this.couponHistory.length>0?`
          <div class="u1-coupon-history-wrap">
            <div class="u1-coupon-history-head">${n(t("ui.coupon.historyTitle"))}</div>
            <div class="u1-coupon-history-list">
              ${this.couponHistory.slice(0,8).map(w=>`
                    <div class="u1-coupon-history-row">
                      <code class="u1-coupon-hist-code u1-tabular-num">${n(w.prefix4)}****</code>
                      <span class="u1-coupon-hist-date u1-tabular-num">${n(T(w.redeemedAt))}</span>
                      <span class="u1-coupon-hist-reward">${n(w.rewardSummary)}</span>
                    </div>
                  `).join("")}
            </div>
          </div>
        `:`<div class="u1-coupon-history-empty">${n(t("ui.coupon.historyEmpty"))}</div>`,y=`
      <div class="u1-section-label">${n(t("ui.coupon.section"))}</div>
      <div class="u1-coupon-box" data-ref="couponBox">
        <div class="u1-coupon-input-grid">
          <input
            type="text"
            class="u1-nick-input u1-coupon-input u1-tabular-num"
            data-ref="couponInput"
            value="${n(this.couponDraft)}"
            maxlength="${Xa}"
            placeholder="${n(t("ui.coupon.placeholder"))}"
            autocomplete="off"
            autocapitalize="characters"
            spellcheck="false"
            aria-label="${n(t("ui.coupon.section"))}"
            ${A||this.couponSubmitting?"disabled":""}
          />
          <button
            type="button"
            class="u1-btn u1-btn-sect u1-compact-btn u1-coupon-submit-btn"
            data-action="redeem-coupon"
            ${A||this.couponSubmitting||this.couponDraft.length<Ra?"disabled":""}
          >
            <span>${n(t("ui.coupon.submitBtn"))}</span>
          </button>
        </div>
        <div class="u1-setting-desc">${n(t("ui.coupon.ruleHint"))}</div>
        ${$?`<div class="u1-settings-notice error" role="alert" data-ref="couponError">${n($)}</div>`:""}
        ${q}
        ${S}
      </div>
    `,C=this.statusNotice?`<div class="u1-settings-notice ${this.statusIsError?"error":""}">${n(this.statusNotice)}</div>`:"",z=this.allowReset?`
        <div class="u1-section-label">${n(t("ui.settings.dataSection"))}</div>
        ${C}
        <div class="u1-save-btn-row">
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="export-save">
            ${L("download",15)}
            <span>${n(t("ui.settings.exportSave"))}</span>
          </button>
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="toggle-import">
            ${L("upload",15)}
            <span>${n(t("ui.settings.importSave"))}</span>
          </button>
        </div>
        ${f}
        <button type="button" class="u1-btn ${this.confirmReset?"u1-btn-danger":"u1-btn-glass"} u1-compact-btn" style="width:100%;margin-top:6px" data-action="reset-save">
          <span>${n(this.confirmReset?t("ui.settings.resetConfirm"):t("ui.settings.resetSave"))}</span>
        </button>
      `:"",N=this.el.querySelector(".u1-sheet-body")?.scrollTop??0;this.el.innerHTML=`
      <div class="u1-sheet-panel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div class="u1-sheet-title">${n(t("ui.settings.title"))}</div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${n(t("ui.common.close"))}">
            ${L("close",18)}
          </button>
        </div>

        <div class="u1-sheet-body">
          ${k}

          <div class="u1-section-label">${n(t("ui.settings.soundSection"))}</div>

          <div class="u1-audio-bus-card ${e.bgmEnabled&&!e.muted?"":"is-off"}">
            <div class="u1-audio-bus-top">
              <div class="u1-audio-bus-label-wrap">
                <span class="u1-audio-bus-ico">${L(e.bgmEnabled&&!e.muted?"musicOn":"musicOff",18)}</span>
                <div>
                  <div class="u1-setting-name">${n(t("ui.audio.bgmLabel"))}</div>
                  <div class="u1-audio-bus-pct u1-tabular-num" data-ref="bgmPctLabel">${Math.round(e.bgmVolume*100)}%${e.bgmEnabled&&!e.muted?"":` · ${n(t("ui.audio.stateOff"))}`}</div>
                </div>
              </div>
              <button type="button" class="u1-switch u1-switch-lg ${e.bgmEnabled&&!e.muted?"on":""}" data-toggle="bgmEnabled" role="switch" aria-checked="${e.bgmEnabled&&!e.muted}" aria-label="${n(t("ui.audio.bgmLabel"))}"></button>
            </div>
            <input type="range" class="u1-slider u1-audio-bus-slider" min="0" max="100" value="${Math.round(e.bgmVolume*100)}" data-range="bgmVolume" ${e.muted||!e.bgmEnabled?"disabled":""}/>
          </div>

          <div class="u1-audio-bus-card ${e.sfxEnabled&&!e.muted?"":"is-off"}">
            <div class="u1-audio-bus-top">
              <div class="u1-audio-bus-label-wrap">
                <span class="u1-audio-bus-ico">${L(e.sfxEnabled&&!e.muted?"sfxOn":"sfxOff",18)}</span>
                <div>
                  <div class="u1-setting-name">${n(t("ui.audio.sfxLabel"))}</div>
                  <div class="u1-audio-bus-pct u1-tabular-num" data-ref="sfxPctLabel">${Math.round(e.sfxVolume*100)}%${e.sfxEnabled&&!e.muted?"":` · ${n(t("ui.audio.stateOff"))}`}</div>
                </div>
              </div>
              <button type="button" class="u1-switch u1-switch-lg ${e.sfxEnabled&&!e.muted?"on":""}" data-toggle="sfxEnabled" role="switch" aria-checked="${e.sfxEnabled&&!e.muted}" aria-label="${n(t("ui.audio.sfxLabel"))}"></button>
            </div>
            <input type="range" class="u1-slider u1-audio-bus-slider" min="0" max="100" value="${Math.round(e.sfxVolume*100)}" data-range="sfxVolume" ${e.muted||!e.sfxEnabled?"disabled":""}/>
          </div>

          <div class="u1-setting-row">
            <span class="u1-setting-name">${n(t("ui.settings.mute"))} <kbd class="u1-inline-kbd">M</kbd></span>
            <button type="button" class="u1-switch ${e.muted?"on":""}" data-toggle="muted" role="switch" aria-checked="${e.muted}" aria-label="${n(t("ui.settings.mute"))}"></button>
          </div>

          <div class="u1-section-label">${n(t("ui.settings.accessSection"))}</div>

          <div class="u1-setting-row u1-setting-col">
            <span class="u1-setting-name">${n(t("ui.settings.textScale"))}</span>
            <div class="u1-mini-seg u1-mini-seg-full">${o}</div>
          </div>

          <div class="u1-setting-row u1-setting-col">
            <span class="u1-setting-name">${n(t("ui.settings.colorblindRim"))}</span>
            <div class="u1-rim-swatches">${d}</div>
          </div>

          <div class="u1-section-label">${n(t("ui.settings.visualSection"))}</div>

          <div class="u1-setting-row u1-setting-col">
            <span class="u1-setting-name">${n(t("ui.settings.quality"))}</span>
            <div class="u1-mini-seg u1-mini-seg-4">${r}</div>
          </div>

          <div class="u1-setting-row">
            <span class="u1-setting-name">${n(t("ui.settings.shake"))}</span>
            <div class="u1-mini-seg">${a}</div>
          </div>

          <div class="u1-setting-row">
            <span class="u1-setting-name">${n(t("ui.settings.reduceFlash"))}</span>
            <button type="button" class="u1-switch ${e.reduceFlash?"on":""}" data-toggle="reduceFlash" role="switch" aria-checked="${e.reduceFlash}" aria-label="${n(t("ui.settings.reduceFlash"))}"></button>
          </div>

          <div class="u1-setting-row">
            <div style="min-width:0;flex:1">
              <div class="u1-setting-name">${n(t("ui.settings.bloodEffect"))}</div>
              <div class="u1-setting-desc">${n(t("ui.settings.bloodEffectDesc"))}</div>
            </div>
            <button type="button" class="u1-switch ${e.bloodEffect!==!1?"on":""}" data-toggle="bloodEffect" role="switch" aria-checked="${e.bloodEffect!==!1}" aria-label="${n(t("ui.settings.bloodEffect"))}"></button>
          </div>

          <div class="u1-setting-row">
            <span class="u1-setting-name">${n(t("ui.settings.vibration"))}</span>
            <button type="button" class="u1-switch ${e.vibration?"on":""}" data-toggle="vibration" role="switch" aria-checked="${e.vibration}" aria-label="${n(t("ui.settings.vibration"))}"></button>
          </div>

          <div class="u1-section-label">${n(t("ui.settings.controlSection"))}</div>

          <div class="u1-setting-row">
            <div style="min-width:0;flex:1">
              <div class="u1-setting-name">${n(t("ui.settings.showRecommendations"))}</div>
              <div class="u1-setting-desc">${n(t("ui.settings.showRecommendationsDesc"))}</div>
            </div>
            <button type="button" class="u1-switch ${e.showRecommendations!==!1?"on":""}" data-toggle="showRecommendations" role="switch" aria-checked="${e.showRecommendations!==!1}" aria-label="${n(t("ui.settings.showRecommendations"))}"></button>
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
              <div class="u1-setting-name">${n(t("ui.settings.dashAim"))}</div>
              <div class="u1-setting-desc">${n(t("ui.settings.dashAimDesc"))}</div>
            </div>
            <button type="button" class="u1-switch ${e.dashAimEnabled!==!1?"on":""}" data-toggle="dashAimEnabled" role="switch" aria-checked="${e.dashAimEnabled!==!1}" aria-label="${n(t("ui.settings.dashAim"))}"></button>
          </div>

          <div class="u1-setting-row ${e.dashAimEnabled!==!1?"":"u1-setting-disabled"}">
            <span class="u1-setting-name">${n(t("ui.settings.dashAimTimeout"))}</span>
            <div class="u1-mini-seg">
              <button type="button" class="u1-mini-seg-btn ${(e.dashAimTimeoutAction??"dash")==="dash"?"active":""}" data-dash-aim-timeout="dash" ${e.dashAimEnabled!==!1?"":"disabled"}>
                ${n(t("ui.settings.dashAimTimeout.dash"))}
              </button>
              <button type="button" class="u1-mini-seg-btn ${e.dashAimTimeoutAction==="cancel"?"active":""}" data-dash-aim-timeout="cancel" ${e.dashAimEnabled!==!1?"":"disabled"}>
                ${n(t("ui.settings.dashAimTimeout.cancel"))}
              </button>
            </div>
          </div>

          <div class="u1-setting-row">
            <div style="min-width:0;flex:1">
              <div class="u1-setting-name">${n(t("ui.settings.swipeDash"))}</div>
              <div class="u1-setting-desc">${n(t("ui.settings.swipeDashDesc"))}</div>
            </div>
            <button type="button" class="u1-switch ${e.swipeDashEnabled?"on":""}" data-toggle="swipeDashEnabled" role="switch" aria-checked="${e.swipeDashEnabled}" aria-label="${n(t("ui.settings.swipeDash"))}"></button>
          </div>

          <div class="u1-setting-row ${e.swipeDashEnabled?"":"u1-setting-disabled"}">
            <span class="u1-setting-name">${n(t("ui.settings.swipeSens"))}</span>
            <div class="u1-mini-seg">${s}</div>
          </div>

          <div class="u1-setting-row">
            <div style="min-width:0;flex:1">
              <div class="u1-setting-name">${n(t("ui.settings.leftHandMode"))}</div>
              <div class="u1-setting-desc">${n(t("ui.settings.leftHandDesc"))}</div>
            </div>
            <button type="button" class="u1-switch ${e.leftHandMode?"on":""}" data-toggle="leftHandMode" role="switch" aria-checked="${e.leftHandMode}" aria-label="${n(t("ui.settings.leftHandMode"))}"></button>
          </div>

          ${ks(t)}

          ${g}
          ${h}
          ${y}
          ${z}
          ${(()=>{const w=Ge();return`
              <div class="u1-settings-ver-row">
                <span class="u1-settings-ver-meta u1-tabular-num">판본 ${n(w.version)}${w.label?` · ${n(w.label)}`:""}</span>
                <button type="button" class="u1-settings-ver-btn" data-action="open-changelog">바뀐 점 ›</button>
              </div>
            `})()}
        </div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${n(t("ui.common.confirm"))}</span>
          </button>
        </div>
      </div>
    `;const O=this.el.querySelector(".u1-sheet-body");O&&N>0&&(O.scrollTop=N),this.el.querySelectorAll('[data-action="close"]').forEach(w=>{w.addEventListener("click",()=>this.callbacks.onClose())}),this.el.querySelector('[data-action="open-changelog"]')?.addEventListener("click",()=>{this.callbacks.onOpenChangelog?.()}),this.el.querySelectorAll("[data-toggle]").forEach(w=>{w.addEventListener("click",()=>{const M=w.dataset.toggle;if(!this.settings)return;if((M==="bgmEnabled"||M==="sfxEnabled")&&this.settings.muted){this.updateSetting({muted:!1,[M]:!0});return}const j=M==="dashAimEnabled"||M==="showRecommendations"||M==="bloodEffect"?this.settings[M]!==!1:!!this.settings[M];this.updateSetting({[M]:!j})})}),this.el.querySelectorAll("[data-dash-aim-timeout]").forEach(w=>{w.addEventListener("click",()=>{const M=w.dataset.dashAimTimeout==="cancel"?"cancel":"dash";this.updateSetting({dashAimTimeoutAction:M})})}),this.el.querySelectorAll("[data-swipe-sens]").forEach(w=>{w.addEventListener("click",()=>{const M=w.dataset.swipeSens;this.updateSetting({swipeDashSensitivity:M})})}),this.el.querySelectorAll("[data-range]").forEach(w=>{w.addEventListener("input",()=>{const M=w.dataset.range,j=Math.max(0,Math.min(1,Number(w.value)/100));if(!this.settings)return;this.settings=Ue({...this.settings,[M]:j}),this.callbacks.onChange({...this.settings});const U=M==="sfxVolume"?"sfxPctLabel":"bgmPctLabel",H=this.el.querySelector(`[data-ref="${U}"]`);H&&(H.textContent=`${Math.round(j*100)}%`)})}),this.el.querySelectorAll("[data-shake]").forEach(w=>{w.addEventListener("click",()=>{const M=w.dataset.shake;this.updateSetting({screenShake:M})})}),this.el.querySelectorAll("[data-quality]").forEach(w=>{w.addEventListener("click",()=>{const M=w.dataset.quality;this.updateSetting({quality:M})})}),this.el.querySelectorAll("[data-text-scale]").forEach(w=>{w.addEventListener("click",()=>{const M=w.dataset.textScale;this.updateSetting({textScale:M})})}),this.el.querySelectorAll("[data-enemy-rim]").forEach(w=>{w.addEventListener("click",()=>{const M=w.dataset.enemyRim;this.updateSetting({colorblindEnemyRim:M})})}),this.el.querySelector('[data-action="open-help"]')?.addEventListener("click",()=>{this.callbacks.onOpenHelp?.("power")}),this.el.querySelector('[data-action="open-credits"]')?.addEventListener("click",()=>{this.callbacks.onOpenHelp?.("credits")}),os(this.el,this.accountState,t,{onLinkGoogle:this.callbacks.onLinkGoogle,onSignOut:this.callbacks.onSignOut,onChangeNickname:this.callbacks.onChangeNickname},()=>{this.openState&&this.render()});const I=this.el.querySelector('[data-ref="couponInput"]'),P=this.el.querySelector('[data-action="redeem-coupon"]');if(I){const w=()=>{const M=At(I.value);I.value!==M&&(I.value=M),this.couponDraft=M,P&&(P.disabled=this.getCouponLockRemainSec()>0||this.couponSubmitting||M.length<Ra)};I.addEventListener("input",w),I.addEventListener("paste",M=>{const j=M.clipboardData?.getData("text")??"";if(j){M.preventDefault();const U=At(j);I.value=U,w()}}),I.addEventListener("focus",()=>{window.setTimeout(()=>{I.scrollIntoView({block:"center",behavior:"smooth"})},180)}),I.addEventListener("keydown",M=>{M.key==="Enter"&&(M.preventDefault(),P?.click())})}const D=w=>{if(w.message&&w.message.trim())return w.message.trim();switch(w.reason){case"invalid_format":return t("ui.coupon.errFormat");case"already_used":return t("ui.coupon.errAlreadyUsed");case"expired":return t("ui.coupon.errExpired");case"rate_limited":case"error":return t("ui.coupon.errRetry");default:return t("ui.coupon.errNotFound")}};P?.addEventListener("click",()=>{if(this.couponSubmitting||this.getCouponLockRemainSec()>0)return;const w=At(I?I.value:this.couponDraft);if(this.couponDraft=w,!ts(w)){this.couponError=t("ui.coupon.errFormat"),this.couponRewards=[],this.render();return}this.couponSubmitting=!0,this.couponError="",this.couponRewards=[],this.render(),(this.callbacks.onRedeemCoupon?Promise.resolve(this.callbacks.onRedeemCoupon(w)):is(w)).then(j=>{if(this.couponSubmitting=!1,j.ok){const U=Ja(j);this.couponFailStreak=0,this.couponLockUntil=0,this.clearLockTimer(),this.couponError="",this.couponRewards=U,this.couponDraft="",this.couponHistory=en(w,U,j.redeemedAt??Date.now()),this.openState&&(this.render(),this.animateCouponRewardCounts())}else this.couponRewards=[],this.couponFailStreak+=1,this.couponFailStreak>=Xs?(this.couponLockUntil=Date.now()+ki,this.couponError=t("ui.coupon.errLocked",{sec:Math.ceil(ki/1e3)}),this.startLockCountdownIfNeeded()):this.couponError=D(j),this.openState&&this.render()})}),this.el.querySelector('[data-action="fullscreen"]')?.addEventListener("click",()=>{No().then(()=>{this.openState&&this.render()})}),this.el.querySelector('[data-action="install-pwa"]')?.addEventListener("click",()=>{Ms().then(()=>{this.openState&&this.render()})}),this.el.querySelector('[data-action="export-save"]')?.addEventListener("click",()=>{const w=this.callbacks.onExportSave();try{const M=new Blob([w],{type:"application/json"}),j=URL.createObjectURL(M),U=document.createElement("a");U.href=j,U.download="gupa-survivors-save.json",document.body.appendChild(U),U.click(),U.remove(),window.setTimeout(()=>URL.revokeObjectURL(j),1e3)}catch{}navigator.clipboard?.writeText&&navigator.clipboard.writeText(w).catch(()=>{}),this.statusNotice=t("ui.settings.exportDone"),this.statusIsError=!1,this.render()}),this.el.querySelector('[data-action="toggle-import"]')?.addEventListener("click",()=>{this.importDrawerOpen=!this.importDrawerOpen,this.statusNotice="",this.render()});const G=this.el.querySelector('[data-ref="importFile"]');G?.addEventListener("change",()=>{const w=G.files?.[0];w&&w.text().then(M=>{const j=this.el.querySelector('[data-ref="importText"]');j&&(j.value=M)})}),this.el.querySelector('[data-action="apply-import"]')?.addEventListener("click",()=>{const M=this.el.querySelector('[data-ref="importText"]')?.value.trim()??"";if(!M){this.statusNotice=t("ui.settings.importError"),this.statusIsError=!0,this.render();return}this.callbacks.onImportSave(M)?(this.importDrawerOpen=!1,this.statusNotice=t("ui.settings.importSuccess"),this.statusIsError=!1,this.render()):(this.statusNotice=t("ui.settings.importError"),this.statusIsError=!0,this.render())}),this.el.querySelector('[data-action="reset-save"]')?.addEventListener("click",()=>{this.confirmReset?(this.confirmReset=!1,this.callbacks.onResetSave()):(this.confirmReset=!0,this.render())})}animateCouponRewardCounts(){ne("coupon"),this.el.querySelectorAll("[data-coupon-count]").forEach(t=>{const a=Number(t.dataset.couponTarget??0),r=t.dataset.couponUnit??"";!Number.isFinite(a)||a<=0||be({el:t,from:0,to:a,durationMs:460,format:o=>`+${F(Math.round(o))}${r}`,scope:"coupon",popOnFinish:!0,sound:"confirmOnly"})})}}const sr="어둠이 가장 짙은 혈월 아래, 진짜 고수들의 밤이 시작된다.",nr=Math.round(1e3/22);function Ki(i,e){return i===0?`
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
    `:i===1?`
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
  `}function or(i,e,t,a,r,o){const s=Ae.find(C=>C.id===e)??Ae[0],d=a.characters[t]??se[t]??se.huashan,c=d.color,u=ut(c,.38),p=yt(c),g=[1,2,3].map(C=>{const z=`story.${e}.cut${C}`,N=r(z);return N!==z?N:C===1&&e==="ch01"?sr:C===1?`${s.order}장 ${s.name}. 붉은 달빛이 산문을 덮쳤다.`:C===2?`마두 ${s.bossName}의 무리가 사방에서 밀려온다.`:`${d.sect} ${d.name}, 동이 틀 때까지 이 자리를 지켜 내라.`}),h=wt();let f=null,x=!1,v=null,k="";const b=(C=!1)=>{f!==null&&(window.clearInterval(f),f=null),C&&v&&k&&(v.textContent=k),x=!1},A=(C,z,N,O)=>{if(b(!1),!C)return;const I=ei(z,22);if(v=C,k=I,N&&!h.reduceMotion){const D=I.indexOf(",");D>0&&D<I.length-1?C.innerHTML=`<span class="u1-brush-line l1">${n(I.slice(0,D+1).trim())}</span><span class="u1-brush-line l2">${n(I.slice(D+1).trim())}</span>`:C.innerHTML=`<span class="u1-brush-line l1">${n(I)}</span>`,C.classList.add("u1-brush-tagline"),window.setTimeout(()=>{O&&O.isConnected&&O.classList.add("moon-lit")},1600);return}if(C.classList.remove("u1-brush-tagline"),h.reduceMotion||I.length<=2){C.textContent=I;return}x=!0;let P=0;C.textContent="",f=window.setInterval(()=>{if(!C.isConnected){b(!1);return}P+=1,C.textContent=I.slice(0,P),P>=I.length&&b(!1)},nr)},$=e==="ch01"||!!(Be(`${e}_2`)||Be(`${e}_3`));let T=0;function q(C,z,N){pt(()=>{if(!z||!z.isConnected)return;const I=Be(N);if(!I||z.querySelector("img"))return;const P=document.createElement("img");P.className="u1-story-photo",P.alt="",P.decoding="async",P.onload=()=>{P.classList.add("loaded"),C?.classList.add("has-story-photo")},P.onerror=()=>P.remove(),P.src=I,z.appendChild(P)})}function S(){const C=g.map((U,H)=>`<div class="u1-story-prog-seg"><div class="u1-story-prog-fill ${H===0?"active":""}" data-seg="${H}"></div></div>`).join("");i.innerHTML=`
      <div
        class="u1-screen u1-story-screen is-single-art"
        style="--sect-color:${n(c)};--sect-glow:${u};--sect-contrast:${p}"
      >
        <div class="u1-story-stage" data-action="advance">
          <div class="u1-story-kenburns single-art" data-ref="kenBurns">
            ${Ki(0,c)}
          </div>
          <div class="u1-story-disciple-wrap u1-story-disciple-hidden" data-ref="discipleWrap">
            ${de(d.id??t,c,d.secondaryColor,"hero",d.name,!1)}
          </div>
          <div class="u1-story-vignette"></div>
        </div>

        <header class="u1-story-top">
          <div class="u1-story-progress">${C}</div>
          <div class="u1-story-top-row">
            <span class="u1-story-chapter-tag">${s.order}장 · ${n(s.name)}</span>
            <button type="button" class="u1-btn u1-btn-glass u1-story-skip" data-action="skip">
              ${n(r("ui.story.skip"))}
            </button>
          </div>
        </header>

        <footer class="u1-story-band" data-action="advance">
          <div class="u1-story-band-meta">
            <span class="u1-story-step-num" data-ref="stepNum">1 / ${g.length}</span>
            <span class="u1-story-tap-hint" data-ref="tapHint">${n(r("ui.story.tapToNext"))}</span>
          </div>
          <p class="u1-story-text" data-ref="storyText">${n(g[0])}</p>
          <div data-ref="beginSlot"></div>
        </footer>
      </div>
    `,ze(i);const z=i.querySelector(".u1-story-stage"),N=i.querySelector('[data-ref="kenBurns"]');q(z,N,`${e}_1`);const O=i.querySelector('[data-ref="stepNum"]'),I=i.querySelector('[data-ref="tapHint"]'),P=i.querySelector('[data-ref="storyText"]'),D=i.querySelector('[data-ref="beginSlot"]'),G=i.querySelector('[data-ref="discipleWrap"]'),w=i.querySelectorAll("[data-seg]"),M=()=>{const U=T===g.length-1;w.forEach((H,ie)=>{H.classList.toggle("done",ie<T),H.classList.toggle("active",ie===T)}),O&&(O.textContent=`${T+1} / ${g.length}`),I&&(I.textContent=r(U?"ui.story.begin":"ui.story.tapToNext")),P&&(P.classList.remove("u1-story-line-enter"),P.offsetWidth,P.classList.add("u1-story-line-enter"),A(P,g[T],!1,i.querySelector(".u1-story-screen"))),G&&G.classList.toggle("u1-story-disciple-hidden",!U),D&&(D.innerHTML=U?`<button type="button" class="u1-btn u1-btn-cta" style="width:100%;margin-top:10px" data-action="next">
               <span>${n(r("ui.story.begin"))}</span>
             </button>`:"",D.querySelector('[data-action="next"]')?.addEventListener("click",H=>{H.stopPropagation(),o.onComplete()}))};A(P,g[0],!1,i.querySelector(".u1-story-screen"));const j=()=>{if(x){b(!0);return}T<g.length-1?(T+=1,M()):(b(!1),o.onComplete())};i.querySelector('[data-action="skip"]')?.addEventListener("click",U=>{U.stopPropagation(),b(!1),o.onSkip()}),i.querySelectorAll('[data-action="advance"]').forEach(U=>{U.addEventListener("click",j)})}function y(){const C=`${e}_${T+1}`,z=T===g.length-1,N=g.map((M,j)=>`<div class="u1-story-prog-seg"><div class="u1-story-prog-fill ${j<T?"done":j===T?"active":""}"></div></div>`).join(""),O=T===2?`<div class="u1-story-disciple-wrap">${de(d.id??t,c,d.secondaryColor,"hero",d.name,!1)}</div>`:"";i.innerHTML=`
      <div
        class="u1-screen u1-story-screen"
        style="--sect-color:${n(c)};--sect-glow:${u};--sect-contrast:${p}"
      >
        <div class="u1-story-stage" data-action="advance">
          <div class="u1-story-kenburns" data-ref="kenBurns">
            ${Ki(T,c)}
          </div>
          ${O}
          <div class="u1-story-vignette"></div>
        </div>

        <header class="u1-story-top">
          <div class="u1-story-progress">${N}</div>
          <div class="u1-story-top-row">
            <span class="u1-story-chapter-tag">${s.order}장 · ${n(s.name)}</span>
            <button type="button" class="u1-btn u1-btn-glass u1-story-skip" data-action="skip">
              ${n(r("ui.story.skip"))}
            </button>
          </div>
        </header>

        <footer class="u1-story-band" data-action="advance">
          <div class="u1-story-band-meta">
            <span class="u1-story-step-num">${T+1} / ${g.length}</span>
            <span class="u1-story-tap-hint">${n(r(z?"ui.story.begin":"ui.story.tapToNext"))}</span>
          </div>
          <p class="u1-story-text">${n(g[T])}</p>
          ${z?`<button type="button" class="u1-btn u1-btn-cta" style="width:100%;margin-top:10px" data-action="next">
                   <span>${n(r("ui.story.begin"))}</span>
                 </button>`:""}
        </footer>
      </div>
    `,ze(i);const I=i.querySelector(".u1-story-stage"),P=i.querySelector('[data-ref="kenBurns"]');q(I,P,C);const D=i.querySelector(".u1-story-text"),G=e==="ch01"&&T===0;A(D,g[T],G,i.querySelector(".u1-story-screen"));const w=()=>{if(x){b(!0);return}T<g.length-1?(T+=1,y()):(b(!1),o.onComplete())};i.querySelector('[data-action="skip"]')?.addEventListener("click",M=>{M.stopPropagation(),b(!1),o.onSkip()}),i.querySelector('[data-action="next"]')?.addEventListener("click",M=>{M.stopPropagation(),w()}),i.querySelectorAll('[data-action="advance"]').forEach(M=>{M.addEventListener("click",w)})}$?y():S()}const Wi="gupa-u1-styles",Yi="gupa-u1-fonts",Qi="gupa-u1-pretendard";function rr(){if(typeof document>"u")return;if(!document.getElementById(Qi)){const t=document.createElement("link");t.id=Qi,t.rel="stylesheet",t.href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css",document.head.appendChild(t)}if(!document.getElementById(Yi)){const t=document.createElement("link");t.id=Yi,t.rel="stylesheet",t.href="https://fonts.googleapis.com/css2?family=Yeon+Sung&display=swap",document.head.appendChild(t)}const i=document.getElementById(Wi);if(i){i.textContent=Zi;return}const e=document.createElement("style");e.id=Wi,e.textContent=Zi,document.head.appendChild(e)}const Zi=`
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
  font-size: clamp(12.5px, 3.4vw, 14px);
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
html.u1-lu-open .u1-coach-layer,
html.u1-lu-open .u1-swipe-guide,
html.u1-lu-open .u1-opening-ctrl-bar,
html.u1-lu-open .u1-banner-slot {
  opacity: 0 !important;
  visibility: hidden !important;
  pointer-events: none !important;
}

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
`;function lr(i,e,t,a,r,o,s,d){const c=Bs(e,t),u=aa(),p=!!e.dailyRecords[u.dateKey]?.cleared,g=!$s()&&!Po(),h=Ka(),f=o?.serverLabel??a("ui.auth.serverLabel"),x=Ge(),v=x.version||o?.buildVersion||"v0.005",k=x.label||"",b=s||d?.displayName||e.profile?.nickname||"무명객",$=d?.mode==="google"?`<button type="button" class="u1-title-nick-pill is-google" data-action="account" aria-label="구글 계정 연결됨 · ${n(b)} · 계정 정보 열기">
         <span class="u1-title-g-wrap" aria-hidden="true">${za(14)}<span class="u1-acc-online-dot"></span></span>
         <span class="u1-title-nick-text">${n(b)}</span>
         <span class="u1-title-acc-state linked">연결됨</span>
       </button>`:`<button type="button" class="u1-title-nick-pill is-guest" data-action="account" aria-label="손님 계정 · ${n(b)} · 계정 정보 열기">
         <span class="u1-acc-guest-tag">손님</span>
         <span class="u1-title-nick-text">${n(b)}</span>
       </button>`,T=!e.settings.muted&&e.settings.bgmEnabled!==!1,q=!e.settings.muted&&e.settings.sfxEnabled!==!1,S=g?`
      <div class="u1-install-hint-bar" data-ref="installHint">
        <button type="button" class="u1-install-hint-main" data-action="install-hint" ${h?"":'aria-label="홈 화면에 추가 안내"'}>
          ${L("download",13)}
          <span>${n(a(h?"ui.pwa.installHintPrompt":"ui.pwa.installHintManual"))}</span>
          ${h?`<em class="u1-install-hint-pill">${n(a("ui.pwa.installNow"))}</em>`:""}
        </button>
        <button type="button" class="u1-install-hint-close" data-action="dismiss-install" aria-label="${n(a("ui.common.close"))}">×</button>
      </div>
    `:"";i.innerHTML=`
    <div class="u1-screen u1-title-screen">
      ${cn()}
      <div class="u1-title-photo-slot" data-ref="titlePhotoSlot"></div>
      <div class="u1-title-scrim" aria-hidden="true"></div>

      <div class="u1-title-top-actions u1-title-top-2row">
        <div class="u1-title-top-row1">
          <div class="u1-title-ver-corner" aria-label="판본과 서버">
            <div class="u1-title-ver-line">
              <button type="button" class="u1-title-ver-btn u1-tabular-num" data-action="changelog" data-ref="titleVerNum" aria-label="판본 바뀐 점 보기">${n(v)}</button>
            </div>
            <div class="u1-title-build-meta-row">
              ${f?`<span class="u1-test-server-badge compact">${n(f)}</span>`:""}
              <span class="u1-title-build-label u1-tabular-num" data-ref="titleBuildLabel" ${k?"":'style="display:none"'}>${n(k)}</span>
            </div>
          </div>
          <div class="u1-title-top-right-btns">
            <button type="button" class="u1-title-ranking-btn" data-action="ranking">
              ${L("trophy",14)}
              <span>${n(a("ui.ranking.title"))}</span>
            </button>
            <button type="button" class="u1-daily-pill-btn ${p?"done":""}" data-action="daily">
              ${L(p?"check":"ultimate",14)}
              <span>${n(a("ui.daily.titleChip"))}</span>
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
              aria-label="${n(a("ui.settings.openHelp"))}"
            ><span class="u1-help-q-dot" aria-hidden="true">?</span><span>${n(a("ui.settings.openHelp"))}</span></button>
            <button
              type="button"
              class="u1-quick-audio-btn ${T?"":"off"}"
              data-action="toggle-bgm"
              aria-pressed="${T}"
              aria-label="${n(`${a("ui.audio.bgmLabel")} ${a(T?"ui.audio.stateOn":"ui.audio.stateOff")}`)}"
              title="${n(a("ui.audio.bgmLabel"))}"
            >${L(T?"musicOn":"musicOff",16)}</button>
            <button
              type="button"
              class="u1-quick-audio-btn ${q?"":"off"}"
              data-action="toggle-sfx"
              aria-pressed="${q}"
              aria-label="${n(`${a("ui.audio.sfxLabel")} ${a(q?"ui.audio.stateOn":"ui.audio.stateOff")}`)}"
              title="${n(a("ui.audio.sfxLabel"))}"
            >${L(q?"sfxOn":"sfxOff",16)}</button>
          </div>
        </div>
      </div>

      <div class="u1-title-hero">
        <div class="u1-title-seal-mark">${n(a("ui.game.sealText"))}</div>
        <h1 class="u1-title-logo-main">${n(a("ui.game.titleMain"))}</h1>
        <div class="u1-title-logo-sub">${n(a("ui.game.titleSub"))}</div>
        ${(()=>{const I=a("ui.game.tagline")||"어둠이 가장 짙은 혈월 아래, 진짜 고수들의 밤이 시작된다.",P=I.indexOf(",");if(P>0&&P<I.length-1){const D=I.slice(0,P+1).trim(),G=I.slice(P+1).trim();return`
              <p class="u1-title-tagline u1-brush-tagline" aria-label="${n(I)}">
                <span class="u1-brush-line l1">${n(D)}</span>
                <span class="u1-brush-line l2">${n(G)}</span>
              </p>
            `}return`<p class="u1-title-tagline u1-brush-tagline"><span class="u1-brush-line l1">${n(I)}</span></p>`})()}
      </div>

      <div class="u1-title-lower">
        ${S}
        <button type="button" class="u1-btn u1-btn-cta u1-title-start-btn" data-action="start">
          ${L("play",20)}
          <span>${n(a("ui.title.start"))}</span>
        </button>

        <nav class="u1-dock" aria-label="주 메뉴">
          <button type="button" class="u1-dock-item active" data-action="start">
            ${L("plumSword",20)}
            <span>${n(a("ui.title.tabPlay"))}</span>
          </button>
          <button type="button" class="u1-dock-item" data-action="training">
            ${L("training",20)}
            <span>${n(a("ui.title.training"))}</span>
            ${c?'<span class="u1-dock-badge" aria-label="강화 가능"></span>':""}
          </button>
          <button type="button" class="u1-dock-item" data-action="records">
            ${L("records",20)}
            <span>${n(a("ui.title.records"))}</span>
          </button>
          <button type="button" class="u1-dock-item" data-action="settings">
            ${L("settings",20)}
            <span>${n(a("ui.title.settings"))}</span>
          </button>
        </nav>
      </div>
    </div>
  `;const y=i.querySelector(".u1-title-screen");y&&window.setTimeout(()=>{y.isConnected&&y.classList.add("moon-lit")},1600);const C=i.querySelector('[data-ref="titlePhotoSlot"]');pt(()=>{if(!C||!C.isConnected)return;const I=Be("title");if(!I||C.querySelector("img"))return;const P=document.createElement("img");P.className="u1-title-bg-photo",P.alt="",P.decoding="async",P.onload=()=>P.classList.add("loaded"),P.onerror=()=>P.remove(),P.src=I,C.appendChild(P)}),i.querySelectorAll('[data-action="start"]').forEach(I=>{I.addEventListener("click",r.onStart)}),i.querySelector('[data-action="training"]')?.addEventListener("click",r.onTraining),i.querySelector('[data-action="records"]')?.addEventListener("click",r.onRecords),i.querySelector('[data-action="ranking"]')?.addEventListener("click",r.onRanking),i.querySelector('[data-action="daily"]')?.addEventListener("click",r.onDaily),i.querySelector('[data-action="manual"]')?.addEventListener("click",()=>r.onManual?.()),i.querySelector('[data-action="help"]')?.addEventListener("click",()=>r.onHelp?.()),i.querySelector('[data-action="changelog"]')?.addEventListener("click",()=>r.onOpenChangelog?.());const N=i.querySelector('[data-ref="titleVerNum"]'),O=i.querySelector('[data-ref="titleBuildLabel"]');Pn(I=>{N&&N.isConnected&&(N.textContent=I.version),O&&O.isConnected&&I.label&&(O.textContent=I.label,O.style.display="")}),i.querySelector('[data-action="toggle-bgm"]')?.addEventListener("click",()=>r.onToggleBgm?.()),i.querySelector('[data-action="toggle-sfx"]')?.addEventListener("click",()=>r.onToggleSfx?.()),i.querySelectorAll('[data-action="settings"]').forEach(I=>{I.addEventListener("click",r.onSettings)}),i.querySelector('[data-action="account"]')?.addEventListener("click",()=>{r.onOpenAccount?r.onOpenAccount():r.onSettings()}),i.querySelector('[data-action="dismiss-install"]')?.addEventListener("click",()=>{Va(),i.querySelector('[data-ref="installHint"]')?.remove()}),i.querySelector('[data-action="install-hint"]')?.addEventListener("click",()=>{Ka()?Ms().then(I=>{I==="accepted"&&(Va(),i.querySelector('[data-ref="installHint"]')?.remove())}):r.onSettings()})}function cr(i,e,t,a,r,o,s,d){ne("training");const c=Ya(t),u=zs(e,t),p=c.map(g=>{const h=Qa(e,g.id),f=h>=g.maxLevel,x=Xi(g,h),v=Ps(e,g),k=r===g.id,b=!f&&!v&&x!==null?Math.max(1,x-e.silver):0;let A="";for(let S=0;S<g.maxLevel;S+=1)A+=`<span class="u1-upg-seg ${S<h?"filled":""}"></span>`;const $=f?"max":v?"ready":"cant",T=f?o("ui.common.max"):`${F(x??0)}${o("ui.common.silverUnit")}`,q=f?"":v?`<span class="u1-upg-buy-tag">+${n(o("ui.training.buy"))}</span>`:`<span class="u1-upg-deficit">${n(o("ui.training.shortBy",{diff:F(b)}))}</span>`;return`
        <button
          type="button"
          class="u1-upg-card ${f?"maxed":v?"affordable":"unaffordable"} ${k?"u1-upg-just-bought":""}"
          data-upgrade-id="${n(g.id)}"
          ${f||!v?'aria-disabled="true"':""}
        >
          <div class="u1-upg-top">
            <div class="u1-upg-icon">${L(g.id,18)}</div>
            <div style="min-width:0;flex:1">
              <div class="u1-upg-name">${n(g.name)}</div>
              <div class="u1-upg-desc">${ra(g.desc??"",18)}</div>
            </div>
          </div>
          <div class="u1-upg-bars">${A}</div>
          <div class="u1-upg-foot">
            <span class="u1-upg-lv">${h}/${g.maxLevel}</span>
            <div class="u1-upg-price-col">
              <span class="u1-upg-price ${$}">${n(T)}</span>
              ${q}
            </div>
          </div>
        </button>
      `}).join("");if(i.innerHTML=`
    <div class="u1-screen u1-modern-bg">
      <header class="u1-topbar">
        <button type="button" class="u1-icon-circle-btn" data-action="back" aria-label="${n(o("ui.common.back"))}">
          ${L("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${n(o("ui.training.heading"))}</div>
          <div class="u1-topbar-sub">${n(o("ui.training.subheading"))}</div>
        </div>
        <span class="u1-silver-chip">${L("silver",14)} <span class="u1-tabular-num" data-ref="trainingSilverVal">${F(e.silver)}${n(o("ui.common.silverUnit"))}</span></span>
      </header>

      <div class="u1-scroll-body">
        <div class="u1-training-grid">${p}</div>
      </div>

      <footer class="u1-sticky-bottom">
        <button
          type="button"
          class="u1-btn ${a?"u1-btn-danger":"u1-btn-glass"} u1-grow"
          data-action="refund"
          ${u<=0?"disabled":""}
        >
          ${L("reroll",16)}
          <span>${n(a?o("ui.training.refundConfirm"):`${o("ui.training.refund")} (${F(u)}${o("ui.common.silverUnit")})`)}</span>
        </button>
      </footer>
    </div>
  `,typeof d=="number"&&d!==e.silver){const g=i.querySelector('[data-ref="trainingSilverVal"]');if(g){const h=o("ui.common.silverUnit");be({el:g,from:d,to:e.silver,durationMs:420,format:f=>`${F(Math.round(f))}${h}`,scope:"training",popOnFinish:!0,sound:"confirmOnly"})}}i.querySelectorAll("[data-upgrade-id]").forEach(g=>{g.addEventListener("click",()=>{const h=g.dataset.upgradeId,f=c.find(x=>x.id===h);f&&s.onPurchase(f)})}),i.querySelector('[data-action="back"]')?.addEventListener("click",s.onBack),i.querySelector('[data-action="refund"]')?.addEventListener("click",()=>{u>0&&s.onRefundAll()})}const dr=[{sec:1,id:"grunt"},{sec:30,id:"wolf"},{sec:90,id:"jiangshi"},{sec:180,id:"archer"},{sec:240,id:"bomber"},{sec:300,id:"shield"},{sec:390,id:"assassin"},{sec:480,id:"shaman"}];function pr(i,e){rr(),zo(),cs();const t=e.getData(),a=po(t.texts),r=lo(i,a),o=Ds();let s=o.data;const d=window.__GUPA_AUTH_PROVIDER__??window.__game?.authProvider,c=d&&typeof d.getSession=="function"&&typeof d.onChange=="function"?d:new Ws(Ks(t),s.profile?.nickname);let u=c.getSession().mode,p=0,g=null,h=!1;function f(){return g?{...g}:c.getSession()}const x="구글 계정에 연결되었다 — 기록이 계정에 저장된다";function v(){const l=Date.now();l-p<1200||(p=l,fe(x))}function k(){p=0,we.delete(`toast:${x}`)}let b="title",A=!1,$=e.getRunState(),T=null,q="",S=!1,y=0,C=null,z=null,N="",O=null,I=null,P=null,D=null,G=null,w="",M=!1,j=0,U=0,H=null,ie=null,ee=null,V,Q=null;try{const l=new URLSearchParams(window.location.search).get("input");(l==="touch"||l==="keyboard")&&(Q=l)}catch{Q=null}function ve(){return Q==="touch"?!1:Q==="keyboard"?!0:!(typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches&&!window.matchMedia("(pointer: fine)").matches)}let Ce=ve();function Re(){G!==null&&(window.clearTimeout(G),G=null),w="",J.el.classList.remove("cinematic-hide")}function Ot(l){return typeof l.resultRevealDelayMs=="number"?Math.max(0,l.resultRevealDelayMs):0}const ye=[];let He=null;const we=new Map;function Pe(){return!!window.__game}const K=document.createElement("div");K.className="u1-root",i.innerHTML="",i.appendChild(K),K.addEventListener("pointerdown",l=>{l.pointerType==="touch"&&Q!=="keyboard"&&ua(!1);const m=l.target;m&&m.closest("button:not(:disabled)")&&Mi(s.settings.vibration,10)});const W=document.createElement("div");W.style.cssText="position:absolute;inset:0;pointer-events:none;",K.appendChild(W);const $e=document.createElement("div");$e.className="u1-hurt-vignette",K.appendChild($e);function Je(){let l="";try{l=new URLSearchParams(window.location.search).get("rule")??""}catch{l=""}const m=z?.ruleId||$?.dailyRuleId||l;return m==="noDash"||m==="no_dash"||$!==null&&$.dash.maxCharges<=0}const J=new yo(a,{onPause:()=>e.setPaused(!0),onDash:()=>{Je()||(te.getActiveTip()==="dash"&&Ke("dash"),e.triggerDash())},onUltimate:()=>{J.setFirstUltHighlight(!1),te.getActiveTip()==="ultimate"&&Ke("ultimate"),e.triggerUltimate()},onBossAppear:l=>ci(l)});J.setGameData(t),J.el.style.display="none",K.appendChild(J.el);const ce=new $o(a,{onChoose:l=>{te.getActiveTip()==="levelUp"&&Ke("levelUp"),e.chooseLevelUp(l)},onReroll:()=>e.rerollLevelUp(),onBanish:l=>e.banishLevelUp(l),onOpenPowerHelp:()=>re.open(s,t,"power")});K.appendChild(ce.el);const te=new Ro(a,{onDismissTip:l=>Ke(l),onDismissAll:()=>{s={...s,onboarding:{...s.onboarding,dismissedAll:!0}},oe(s)}});K.appendChild(te.el);const Le=new Io(a,{onResume:()=>e.setPaused(!1),onOpenSettings:()=>R.open(s.settings,!1),onOpenHelp:l=>re.open(s,t,l),onOpenManual:(l,m)=>re.openManual(s,t,{sectId:l,equippedSkillIds:m}),onToggleBgm:()=>da(),onToggleSfx:()=>tt(),onAbandon:()=>{Le.hide(),te.hide(),at(),z=null,J.setDailyRule(null),e.endRun("abandon")}});K.appendChild(Le.el);const ke=new Fo(a,{onClose:()=>ke.close(),onClaimAchievement:l=>{const m=on(s,l);return m?(s=m,oe(s),fe(`${l.name} 보상 수령!`),s):null},onStartDaily:l=>{z=l,Mt(l.characterId,l.stageId,l.difficultyId,l.seed)},onQuickPlay:()=>{y=0,b="characters",X()},onOpenMastery:()=>{De.open(s,t,s.selectedCharacterId)}});K.appendChild(ke.el);const De=new To(a,()=>De.close());K.appendChild(De.el);const re=new mo(a,()=>re.close());K.appendChild(re.el);const _e=new On(a);K.appendChild(_e.el);const pe=new jo(a,{onClose:()=>pe.close(),onStartPlay:()=>{y=0,b="characters",X()}});K.appendChild(pe.el);function Me(){return s.profile?.nickname||c.getSession().displayName}function Ve(l){s={...s,profile:{nickname:l,updatedAt:Date.now()}},oe(s),pe.refresh(s,l),(b==="title"||b==="result")&&X()}function et(l){const m=Ue(l),_=_s(m);e.applySettings({..._,reduceFlash:m.reduceFlash||m.bloodEffect===!1});const E=window.__game,B=!m.muted&&m.bgmEnabled,Y=!m.muted&&m.sfxEnabled;E?.setBgmEnabled?.(B),E?.setSfxEnabled?.(Y),E?.audio?.setBgmEnabled?.(B),E?.audio?.setSfxEnabled?.(Y)}function kt(l){const m=Ue(l);s={...s,settings:m},oe(s),$t(m),et(m),Le.refreshAudio(m),R.isOpenModal()&&R.syncSettings(m),b==="title"&&X()}function da(){const l=Ue(s.settings),m=l.muted?!0:!l.bgmEnabled;kt({...l,muted:!1,bgmEnabled:m}),fe(a(m?"ui.audio.bgmOnToast":"ui.audio.bgmOffToast"))}function tt(){const l=Ue(s.settings),m=l.muted?!0:!l.sfxEnabled;kt({...l,muted:!1,sfxEnabled:m}),fe(a(m?"ui.audio.sfxOnToast":"ui.audio.sfxOffToast"))}function Te(){const l=Ue(s.settings),m=!l.muted;kt({...l,muted:m}),fe(a(m?"ui.audio.muteOnToast":"ui.audio.muteOffToast"))}const R=new ir(a,{onChange:l=>{const m=Ue(l);s={...s,settings:m},oe(s),$t(m),et(m),Le.refreshAudio(m),b==="title"&&X()},onExportSave:()=>Os(s),onImportSave:l=>{const m=qs(l);return m?(s=m,s.profile?.nickname&&c.setNickname(s.profile.nickname),$t(s.settings),et(s.settings),X(),!0):!1},onResetSave:()=>{s=Ns(),$t(s.settings),et(s.settings),fe(a("ui.settings.resetDone")),R.close(),X()},onOpenHelp:l=>{R.close(),re.open(s,t,l)},onOpenChangelog:()=>{R.close(),_e.open()},onLinkGoogle:async()=>{const l=await c.linkGuestToGoogle();if(l.ok&&b==="title"&&X(),l.ok)v();else{const m=l.message||a("ui.auth.errRetry");fe(m)}return{ok:l.ok,message:l.message||(l.ok?"구글 계정에 연결되었다":a("ui.auth.errRetry"))}},onSignOut:async()=>{await c.signOut(),fe(a("ui.settings.signedOutToast")),b==="title"&&X()},onChangeNickname:async l=>{const m=await c.setNickname(l);return m.ok&&m.nickname&&Ve(m.nickname),m},onRedeemCoupon:async l=>{const m=await is(l);if(m.ok){const _=Ja(m);let E=0;for(const B of _)(B.type==="silver"||B.type==="gold")&&(E+=Math.max(0,Math.floor(B.amount)));E>0&&(s={...s,silver:s.silver+E,stats:{...s.stats,totalSilverEarned:s.stats.totalSilverEarned+E},updatedAt:Date.now()},oe(s),b==="training"&&X()),fe(a("ui.coupon.rewardTitle"))}return m},getAuthInfo:()=>({session:f(),config:c.getConfig()}),onClose:()=>R.close()});K.appendChild(R.el);const Z=new gn(a,{getAuthInfo:()=>({session:f(),config:c.getConfig()}),onLinkGoogle:async()=>{const l=await c.linkGuestToGoogle();return l.ok&&(b==="title"||b==="result")&&X(),l.ok?v():fe(l.message||a("ui.auth.errRetry")),{ok:l.ok,message:l.message||(l.ok?"구글 계정에 연결되었다":a("ui.auth.errRetry"))}},onSignOut:async()=>{await c.signOut(),fe(a("ui.settings.signedOutToast")),(b==="title"||b==="result")&&X()},onChangeNickname:async l=>{const m=await c.setNickname(l);return m.ok&&m.nickname&&Ve(m.nickname),m},onClose:()=>{}});K.appendChild(Z.el);const ge=c.onChange(l=>{const m=u;u=l.mode,l.displayName&&l.displayName!==s.profile?.nickname&&(s={...s,profile:{nickname:l.displayName,updatedAt:Date.now()}},oe(s)),Z.refresh(),R.refreshAuth(),pe.refresh(s,l.displayName||Me()),(b==="title"||b==="result")&&X(),l.mode!=="google"?k():m!=="google"&&l.mode==="google"&&v()}),Se=new Lo(c,a,{onEnteredAsGuest:l=>{Ve(l)},onNotice:l=>fe(l)});K.appendChild(Se.el);const Ht=Kn(K,a,s.settings.reduceFlash),St=new Wn(a);K.appendChild(St.el);const he=document.createElement("div");he.className="u1-banner-slot",he.style.display="none",K.appendChild(he);const _t=new zn(a);K.appendChild(_t.el);function ua(l){Ce=l,K.classList.toggle("u1-kbd-mode",l),K.classList.toggle("u1-touch-mode",!l),te.setKeyboardMode(l)}function oi(l){const m=s.selectedCompanionId??null;if(!m||m===l)return null;const _=t.characters[m]??se[m];return _&&(Nt()||qe(s,m,_))?m:null}function pa(l,m){const _=Date.now();if(_-U<3200)return;const E=window.__game?.stats?.();let B=l||E?.companionId||null;if(!B&&m){for(const[it,ft]of Object.entries({...se,...t.characters}))if(ft.name&&m.includes(ft.name)||ft.sect&&m.includes(ft.sect)){B=it;break}}if(!B)try{const it=new URLSearchParams(window.location.search);B=it.get("companion")||it.get("ally")||s.selectedCompanionId||null}catch{B=s.selectedCompanionId||null}if(!B)return;const Y=t.characters[B]??se[B];if(!Y)return;U=_;const ae=t.skills[Y.ultimate]?.name||Ze[Y.ultimate]||"합격 지원",Ye=a("ui.companion.alertJoined",{name:ae});J.showCompanionAlert(B,Y.sect,Y.name,Y.color,Y.secondaryColor??"#1a1e2e",Ye,3400)}function Ke(l){l==="ultimate"&&J.setFirstUltHighlight(!1),te.hide(),!s.onboarding.seenTips.includes(l)&&(s={...s,onboarding:{...s.onboarding,seenTips:[...s.onboarding.seenTips,l]}},oe(s))}function We(l){s.onboarding.seenTips.includes(l)||(s={...s,onboarding:{...s.onboarding,seenTips:[...s.onboarding.seenTips,l]}},oe(s))}function $t(l){J.setLeftHandMode(l.leftHandMode),te.setLeftHandMode(l.leftHandMode),K.classList.toggle("reduce-motion",l.reduceFlash),K.classList.toggle("blood-off",l.bloodEffect===!1),document.documentElement.dataset.bloodEffect=l.bloodEffect===!1?"0":"1",Ht.setReduceMotion(l.reduceFlash),kn({reduceMotion:l.reduceFlash,lowSpec:l.quality==="low",muted:l.muted||l.sfxEnabled===!1,sfxVolume:Math.max(0,Math.min(1,l.sfxVolume*l.masterVolume))}),K.classList.toggle("u1-text-large",l.textScale==="large"),K.classList.toggle("u1-text-xlarge",l.textScale==="xlarge");const m=Wa.find(E=>E.id===l.colorblindEnemyRim)??Wa[0];K.style.setProperty("--enemy-rim-color",m.hex),document.documentElement.dataset.enemyRim=m.id,document.documentElement.dataset.quality=l.quality,document.documentElement.dataset.swipeDash=l.swipeDashEnabled?"1":"0",document.documentElement.dataset.swipeDashSensitivity=l.swipeDashSensitivity,document.documentElement.dataset.dashAim=l.dashAimEnabled!==!1?"1":"0",document.documentElement.dataset.dashAimTimeout=l.dashAimTimeoutAction==="cancel"?"cancel":"dash",document.documentElement.style.setProperty("--enemy-rim-color",m.hex),window.__game?.setDashAimSettings?.({enabled:l.dashAimEnabled!==!1,timeoutAction:l.dashAimTimeoutAction==="cancel"?"cancel":"dash"})}function ga(){I!==null&&(window.clearTimeout(I),I=null),P!==null&&(window.clearTimeout(P),P=null)}function je(){at()}function at(){ga(),ye.length=0,He=null,he.innerHTML="",he.style.display="none",_t.hide()}function ri(){if(He!==null||P!==null)return;const l=ye.shift();if(!l){he.innerHTML="",he.style.display="none";return}if(b==="playing"&&($?.phase==="paused"||$?.phase==="levelUp")){ye.length=0,he.innerHTML="",he.style.display="none";return}if(He=l.key,K.classList.toggle("in-combat",b==="playing"),K.classList.toggle("has-top-banner",J.hasTopBanner()),K.classList.toggle("has-perf-chip",J.hasPerfChip()),l.kind==="bossEntry"){const m=l.boss.introLine?`<div class="u1-boss-entry-quote">“${n(l.boss.introLine)}”</div>`:"";he.innerHTML=`
        <div class="u1-boss-entry-banner u1-banner-capped" role="status">
          <div class="u1-boss-entry-tag">${n(a("ui.hud.bossTag"))}</div>
          <div class="u1-boss-entry-name">${n(l.boss.name)}</div>
          ${m}
        </div>
      `}else l.kind==="cutin"?(l.sectColor&&ha(l.sectColor),he.innerHTML=`
        <div class="u1-cutin-banner u1-banner-capped" role="status">
          <div class="u1-cutin-tag">${n(l.tag)}</div>
          <div class="u1-cutin-name">${n(l.name)}</div>
        </div>
      `):he.innerHTML=`
        <div class="u1-toast u1-toast-queued" role="status">${n(l.text)}</div>
      `;he.style.display="flex",I=window.setTimeout(()=>{I=null,He=null,he.innerHTML="",he.style.display="none",ye.length>0&&(P=window.setTimeout(()=>{P=null,ri()},120))},l.durationMs)}function li(l){const m=Date.now(),_=we.get(l.key)??0;if(m-_<2500||He===l.key||ye.some(B=>B.key===l.key))return;if(we.set(l.key,m),ye.length>=3){let B=ye.findIndex(Y=>Y.priority<=l.priority);if(B<0)return;ye.splice(B,1)}let E=ye.length;for(let B=0;B<ye.length;B+=1)if(l.priority>ye[B].priority){E=B;break}ye.splice(E,0,l),ri()}function fe(l){const m=l.trim();if(m&&!m.startsWith("마두 출현")&&!(Pe()&&m.startsWith("정예 등장"))){if(b==="playing"&&(m.includes("동행 합격")||m.includes("합격 지원"))){pa(void 0,m);return}b==="playing"&&$?.defenseEvent&&(m.includes("봉화대")||m.includes("사형제")||m.includes("현판")||m.includes("결계석"))&&!m.includes("성공")&&!m.includes("실패")||b==="playing"&&($?.phase==="paused"||$?.phase==="levelUp")||(m.includes("비급 상자")&&te.maybeShow("chest",s.onboarding)&&We("chest"),li({kind:"toast",priority:1,key:`toast:${m}`,durationMs:2e3,text:m}))}}function ci(l){ga(),ye.length=0,He=null,he.innerHTML="",he.style.display="none",_t.show(l),te.maybeShow("bossPatternAim",s.onboarding)&&We("bossPatternAim")}function di(l,m,_){_&&ha(_),!Pe()&&li({kind:"cutin",priority:2,key:`cutin:${l}:${m}`,durationMs:950,tag:l,name:m,sectColor:_})}function Es(){s.settings.reduceFlash||s.settings.bloodEffect===!1||($e.classList.add("active"),D!==null&&window.clearTimeout(D),D=window.setTimeout(()=>{$e.classList.remove("active"),D=null},150),Mi(s.settings.vibration,28))}function ha(l){K.style.setProperty("--sect-color",l),K.style.setProperty("--sect-glow",ut(l,.36)),K.style.setProperty("--sect-contrast",yt(l))}function Mt(l,m,_,E){Re(),q="",T=null,N="",M=!1,j=0,U=0,H=null,ne("result"),ne("training"),ne("hud-silver"),J.resetRunTracking(),J.setDailyRule(z?{id:z.ruleId,title:z.ruleTitle}:null),at(),te.hide();const B=oi(l);s={...s,selectedCharacterId:l,selectedCompanionId:B,selectedStageId:m,selectedDifficultyId:_},oe(s);const Y=Hs(s,t.meta);St.show({characterId:l,companionId:B,stageId:m,difficultyId:_,data:t,onRetry:()=>Mt(l,m,_,E)}),b="playing",W.innerHTML="",J.el.style.display="flex",e.startRun({characterId:l,companionId:B,stageId:m,difficultyId:_,metaBonuses:Y,seed:E,dailyRuleId:z?.ruleId,dailyRuleTitle:z?.ruleTitle,dailyRuleDesc:z?.ruleDesc})}function ui(l,m,_){z=null,s={...s,selectedCharacterId:l,selectedStageId:m,selectedDifficultyId:_},oe(s),s.onboarding.seenStories.includes(m)?Mt(l,m,_):(b="story",X())}function pi(l){s.onboarding.seenStories.includes(l)||(s={...s,onboarding:{...s.onboarding,seenStories:[...s.onboarding.seenStories,l]}},oe(s))}function Cs(l){let m=!1,_=s.discoveredSkills,E=s.discoveredEvolutions,B=s.discoveredEnemies,Y=s.stats.eventSuccessCounts;for(const ae of l.weapons)ae.id&&!_.includes(ae.id)&&(_===s.discoveredSkills&&(_=[..._]),_.push(ae.id),m=!0),ae.evolved&&ae.id&&!E.includes(ae.id)&&(E===s.discoveredEvolutions&&(E=[...E]),E.push(ae.id),m=!0);for(const ae of l.passives)ae.id&&!_.includes(ae.id)&&(_===s.discoveredSkills&&(_=[..._]),_.push(ae.id),m=!0);l.boss?.id&&!B.includes(l.boss.id)&&(B===s.discoveredEnemies&&(B=[...B]),B.push(l.boss.id),m=!0);for(const ae of dr)l.elapsedSec>=ae.sec&&t.enemies[ae.id]&&!B.includes(ae.id)&&(B===s.discoveredEnemies&&(B=[...B]),B.push(ae.id),m=!0);if(l.defenseEvent&&l.defenseEvent.status==="success"){const ae=`${l.defenseEvent.type}:${Math.floor(l.elapsedSec/30)}`;ae!==N&&(N=ae,Y={...Y,[l.defenseEvent.type]:(Y[l.defenseEvent.type]??0)+1},m=!0)}m&&(s={...s,discoveredSkills:_,discoveredEvolutions:E,discoveredEnemies:B,stats:{...s.stats,eventSuccessCounts:Y}},oe(s))}function X(){if(S=!1,ne("result"),ne("training"),ke.close(),pe.close(),re.close(),je(),at(),b==="playing"){W.innerHTML="",J.el.style.display="flex";return}if(J.el.style.display="none",h||ce.update(null),Le.hide(),te.hide(),b==="title")y=0,lr(W,s,t.meta,a,{onStart:()=>{y=0,b="characters",X()},onTraining:()=>{C=null,b="training",X()},onRecords:()=>{je(),ke.open(s,t,"history")},onRanking:()=>{je(),pe.open(s,t,Me(),c.getConfig(),{highlightRunId:ie,prevBestRank:ee})},onDaily:()=>{je(),ke.open(s,t,"daily")},onSettings:()=>{je(),R.open(s.settings,!0)},onOpenAccount:()=>{je(),Z.open()},onHelp:()=>{je(),re.open(s,t,"power")},onManual:()=>{je(),re.openManual(s,t,{sectId:s.selectedCharacterId})},onOpenChangelog:()=>{je(),_e.open()},onToggleBgm:()=>da(),onToggleSfx:()=>tt()},c.getConfig(),Me(),f());else if(b==="characters")Go(W,s,t,s.selectedCharacterId,y,a,{onSelectCharacter:(l,m)=>{y=m,s={...s,selectedCharacterId:l},oe(s),X()},onBack:()=>{y=0,b="title",X()},onConfirm:l=>{y=0;const m=s.selectedCompanionId===l?null:s.selectedCompanionId??null;s={...s,selectedCharacterId:l,selectedCompanionId:m},oe(s),b="stages",X()},onQuickStart:l=>{y=0;const m=s.selectedCompanionId===l?null:s.selectedCompanionId??null;s={...s,selectedCharacterId:l,selectedCompanionId:m},oe(s),b="companion",X()},onOpenMastery:l=>{De.open(s,t,l)},onOpenPowerHelp:()=>{re.open(s,t,"power")},onOpenManual:l=>{re.openManual(s,t,{sectId:l})}});else if(b==="companion"){const l=s.selectedCharacterId,m=oi(l);ro(W,s,t,l,m,a,{onSelectCompanion:_=>{s={...s,selectedCompanionId:_},oe(s),X()},onBack:()=>{y=0,b="characters",X()},onPickStage:()=>{b="stages",X()},onStartRun:_=>{s={...s,selectedCompanionId:_},oe(s),ui(l,s.selectedStageId,s.selectedDifficultyId)}})}else if(b==="stages")Xo(W,s,t,s.selectedCharacterId,s.selectedStageId,s.selectedDifficultyId,a,{onSelectStage:l=>{s={...s,selectedStageId:l},oe(s),X()},onSelectDifficulty:l=>{s={...s,selectedDifficultyId:l},oe(s),X()},onBack:()=>{y=0,b="companion",X()},onStartRun:(l,m)=>{ui(s.selectedCharacterId,l,m)}});else if(b==="story"){const l=s.selectedStageId,m=s.selectedCharacterId,_=s.selectedDifficultyId;or(W,l,m,t,a,{onComplete:()=>{pi(l),Mt(m,l,_)},onSkip:()=>{pi(l),Mt(m,l,_)}})}else if(b==="training")jt();else if(b==="result"){const l=$?.result??null;if(!l){b="title",X();return}const m=J.getRunTelemetry(),_=window.__game?.stats?.(),E=l.companionId!==void 0?l.companionId:_&&"companionId"in _?_.companionId??null:s.selectedCompanionId??null,B={...l,companionId:E,maxCombo:l.maxCombo??m.maxCombo,damageTaken:l.damageTaken??m.damageTaken};Wo(W,B,T,s,t,a,{onRetry:()=>{Re(),q="",T=null,N="",M=!1,j=0,U=0,J.resetRunTracking(),b="playing",W.innerHTML="",J.el.style.display="flex",e.retryRun()},onTraining:()=>{z=null,J.setDailyRule(null),e.endRun("returnToTitle"),C=null,b="training",X()},onTitle:()=>{z=null,J.setDailyRule(null),e.endRun("returnToTitle"),b="title",X()},onRanking:()=>{pe.open(s,t,Me(),c.getConfig(),{highlightRunId:ie,prevBestRank:ee})},onOpenChangelog:()=>{_e.open()}},Me(),H,f())}else if(b==="ending"){const l=!!$?.result;ho(W,a,{onGoResult:l?()=>{b="result",X()}:void 0,onGoTitle:()=>{z=null,J.setDailyRule(null),l&&e.endRun("returnToTitle"),b="title",X()}},A),A=!1}}function jt(){const l=V;V=void 0,cr(W,s,t.meta,S,C,a,{onPurchase:m=>{const _=s.silver,E=Us(s,m);if(!E){fe(a("ui.training.needSilver"));return}s=E,V=_,S=!1,C=m.id,oe(s),fe(a("ui.training.purchased",{name:m.name})),jt(),O!==null&&window.clearTimeout(O),O=window.setTimeout(()=>{C=null,O=null},620)},onRefundAll:()=>{if(!S){S=!0,jt();return}const m=s.silver;s=Fs(s,t.meta),V=m,S=!1,C=null,oe(s),fe(a("ui.training.refundDone")),jt()},onBack:()=>{ne("training"),C=null,b="title",X()}},l)}function Ls(l){const m=te.getActiveTip();if(m==="ultimate"&&(!l.ultimate.ready||l.ultimate.gauge<100)?(J.setFirstUltHighlight(!1),te.dismissIfActive("ultimate",!0)):m==="dash"&&l.dash.charges<=0?te.dismissIfActive("dash",!0):m==="levelUp"&&l.phase!=="levelUp"&&te.dismissIfActive("levelUp",!0),s.onboarding.dismissedAll)return;if(l.phase==="levelUp"&&l.levelUp){te.maybeShow("levelUp",s.onboarding)&&We("levelUp");return}if(l.phase!=="playing"){J.setFirstUltHighlight(!1),te.hide();return}if(!M&&l.elapsedSec<4.5&&(M=!0,s.onboarding.seenTips.includes("controlsBar")||(J.showOpeningControlBar(3e3),We("controlsBar")),!Je()&&!s.onboarding.seenTips.includes("swipeDash")&&(J.showSwipeDashGuide(Ce,3e3),We("swipeDash"))),l.ultimate.ready&&l.ultimate.gauge>=100&&!s.onboarding.seenTips.includes("ultimate")){te.getActiveTip()&&te.getActiveTip()!=="ultimate"&&te.hide(),te.maybeShow("ultimate",s.onboarding)&&(J.setFirstUltHighlight(!0),We("ultimate"));return}if(te.getActiveTip())return;if(!s.onboarding.seenTips.includes("qiGauge")&&(l.qiReady||typeof l.qiGauge=="number"&&l.qiGauge>=85)){te.maybeShow("qiGauge",s.onboarding)&&We("qiGauge");return}!Je()&&l.dash.charges>0&&l.elapsedSec>=4&&l.elapsedSec<=25&&te.maybeShow("dash",s.onboarding)&&We("dash")}function Ft(l){const m=l!==void 0?l:e.getRunState();if($=m,!m)return;if(ha(m.sectColor),m.phase==="victory"||m.phase==="defeat"){te.hide(),ce.update(null),Le.hide(),at();let E=!1,B=q;if(m.result){const Ye=`${m.result.characterId}:${m.result.stageId}:${Math.round(m.result.elapsedSec)}:${m.result.kills}:${m.result.silverEarned}:${m.result.victory}`;if(B=Ye,Ye!==q){q=Ye,E=!0;const it=z!==null,ft=it?Math.round(m.result.silverEarned*(z.silverBonusPct/100)):0,Ts=m.result.silverEarned+ft,ma=window.__game?.stats?.(),As=m.result.companionId!==void 0?m.result.companionId:ma&&"companionId"in ma?ma.companionId??null:s.selectedCompanionId??null,mi=Tt(s,Me(),{category:"bestTime",stageId:"all"});ee=mi.length>0?mi.length+1:null;const bi=js(s,{characterId:m.result.characterId,companionId:As,stageId:m.result.stageId,difficultyId:m.result.difficultyId,victory:m.result.victory,elapsedSec:m.result.elapsedSec,kills:m.result.kills,silverEarned:Ts,level:m.result.level,weaponIds:m.result.weapons.map(st=>st.id),passiveIds:m.result.passives.map(st=>st.id),evolvedIds:m.result.weapons.filter(st=>st.evolved).map(st=>st.id),isDaily:it,dailyDateKey:z?.dateKey},t.characters,t.meta);s=bi.save,ie=s.bestRecords[0]?.id??null,T=bi,oe(s)}}const Y=m.phase==="victory"&&m.result?.stageId==="ch11",ae=()=>{G=null,w="",J.el.classList.remove("cinematic-hide"),Y?(A=!1,b="ending"):b="result",X()};if(E){const Ye=Ot(m);if(Ye>0&&b==="playing"){Re(),w=B,J.el.classList.add("cinematic-hide"),G=window.setTimeout(()=>{w===B&&ae()},Ye);return}Re(),ae();return}if(G!==null)return;b!=="result"&&b!=="ending"&&ae();return}if(m.phase==="idle"){b==="playing"&&(b="title",X());return}b!=="playing"&&(b="playing",W.innerHTML="",J.el.style.display="flex"),m.phase==="playing"&&St.isActive()&&St.markReady(),Cs(m),m.boss&&m.boss.hp>0&&m.boss.maxHp>0?H={name:m.boss.name,hpPct:Math.max(1,Math.min(99,Math.round(m.boss.hp/m.boss.maxHp*100)))}:m.boss&&m.boss.hp<=0&&(H=null),J.update(m);const _=window.__game?.stats?.();if(_&&typeof _.companionStrikeCount=="number"&&(_.companionStrikeCount>j&&_.companionId?(j=_.companionStrikeCount,pa(_.companionId)):_.companionStrikeCount<j&&(j=_.companionStrikeCount)),J.el.classList.toggle("cinematic-hide",m.hp<=0),K.classList.toggle("in-combat",!0),K.classList.toggle("has-top-banner",J.hasTopBanner()),K.classList.toggle("has-perf-chip",J.hasPerfChip()),m.phase==="levelUp"&&m.levelUp){at(),Le.hide();const E=m.hp/Math.max(1,m.maxHp),B=!!m.boss||m.elapsedSec>=Math.max(120,(m.stageDurationSec||600)-90);ce.update(m.levelUp,m.characterId,m.sectColor,m.weapons,m.passives,t.skills,{showRecommendations:s.settings.showRecommendations!==!1,confirmTwoTap:s.settings.confirmLevelUpTwoTap===!0,hpRatio:E,bossSoon:B})}else h||ce.update(null);m.phase==="paused"?(je(),at(),Le.show(m,t.skills,s.settings)):Le.hide(),Ls(m)}function ht(l,m){if(l.length===0)return;const _=document.activeElement,E=_?l.indexOf(_):-1,B=E<0?0:(E+m+l.length)%l.length,Y=l[B];Y.focus(),Y.scrollIntoView({block:"nearest",behavior:"smooth"})}function gi(l){Q!=="touch"&&ua(!0);const m=document.activeElement?.tagName;if(m==="TEXTAREA"||m==="INPUT"){l.key==="Escape"&&R.isOpenModal()&&(l.preventDefault(),R.close());return}if((l.code==="KeyM"||l.key==="m"||l.key==="M")&&!l.ctrlKey&&!l.metaKey&&!l.altKey){l.preventDefault(),Te();return}if(Se.isOpenModal()){const E=Se.el.querySelector('[data-action="guest"]');E&&(l.key==="Enter"||l.code==="Space")&&(l.preventDefault(),E.click());return}if(pe.isOpenModal()){if(l.key==="Escape")l.preventDefault(),pe.close();else if(l.key==="ArrowLeft"||l.key==="ArrowRight"){l.preventDefault();const E=Array.from(pe.el.querySelectorAll("[data-cat]")),B=E.findIndex(Y=>Y.classList.contains("active"));E.length>0&&E[(Math.max(0,B)+(l.key==="ArrowRight"?1:-1)+E.length)%E.length].click()}return}if(re.isOpenModal()){if(l.key==="Escape")l.preventDefault(),re.close();else if(l.key==="ArrowLeft"||l.key==="ArrowRight"){l.preventDefault();const E=Array.from(re.el.querySelectorAll("[data-help-tab]")),B=E.findIndex(Y=>Y.classList.contains("active"));E.length>0&&E[(Math.max(0,B)+(l.key==="ArrowRight"?1:-1)+E.length)%E.length].click()}return}if(De.isOpenModal()){if(l.key==="Escape")l.preventDefault(),De.close();else if(l.key==="ArrowLeft"||l.key==="ArrowRight"){l.preventDefault();const E=Array.from(De.el.querySelectorAll("[data-mastery-char]")),B=E.findIndex(Y=>Y.classList.contains("active"));E.length>0&&E[(Math.max(0,B)+(l.key==="ArrowRight"?1:-1)+E.length)%E.length].click()}return}if(Z.isOpenModal()){l.key==="Escape"&&(l.preventDefault(),Z.close());return}if(R.isOpenModal()){l.key==="Escape"&&(l.preventDefault(),R.close());return}if(ke.isOpenModal()){if(l.key==="Escape")l.preventDefault(),ke.close();else if(l.key==="ArrowLeft"||l.key==="ArrowRight"){l.preventDefault();const E=Array.from(ke.el.querySelectorAll("[data-hub-tab]")),B=E.findIndex(Y=>Y.classList.contains("active"));E.length>0&&E[(Math.max(0,B)+(l.key==="ArrowRight"?1:-1)+E.length)%E.length].click()}return}if(ce.isOpen()){const E=ce.getChoiceCount(),B=Number(l.key);B>=1&&B<=E?(l.preventDefault(),te.getActiveTip()==="levelUp"&&Ke("levelUp"),ce.chooseByIndex(B-1)):l.key==="ArrowLeft"?(l.preventDefault(),ce.moveFocus(-1)):l.key==="ArrowRight"?(l.preventDefault(),ce.moveFocus(1)):l.key==="Enter"||l.code==="Space"?(l.preventDefault(),te.getActiveTip()==="levelUp"&&Ke("levelUp"),ce.confirmFocused()):l.key==="Escape"?(l.preventDefault(),ce.clearSelection()):(l.key==="r"||l.key==="R")&&ce.canReroll()&&(l.preventDefault(),ce.triggerRerollWithFlip());return}if(b==="title"){const E=Array.from(W.querySelectorAll(".u1-title-start-btn, .u1-dock-item, .u1-title-ranking-btn, .u1-daily-pill-btn"));if(l.key==="ArrowRight"||l.key==="ArrowDown")l.preventDefault(),ht(E,1);else if(l.key==="ArrowLeft"||l.key==="ArrowUp")l.preventDefault(),ht(E,-1);else if(l.key==="Enter"||l.code==="Space"){l.preventDefault();const B=document.activeElement;B&&E.includes(B)?B.click():W.querySelector(".u1-title-start-btn")?.click()}return}if(b==="story"){l.code==="Space"||l.key==="Enter"||l.key==="ArrowRight"?(l.preventDefault(),W.querySelector('[data-action="next"], [data-action="advance"]')?.click()):l.key==="Escape"&&(l.preventDefault(),W.querySelector('[data-action="skip"]')?.click());return}if(b==="ending"){l.code==="Space"||l.key==="Enter"||l.key==="ArrowRight"?(l.preventDefault(),W.querySelector('[data-action="next"], [data-action="advance"], [data-action="result"], [data-action="title"]')?.click()):l.key==="Escape"&&(l.preventDefault(),W.querySelector('[data-action="skip"], [data-action="title"]')?.click());return}if(b==="characters"){if(l.key==="ArrowLeft")l.preventDefault(),W.querySelector('[data-action="prev"]')?.click();else if(l.key==="ArrowRight")l.preventDefault(),W.querySelector('[data-action="next"]')?.click();else if(l.key==="Enter"||l.code==="Space"){l.preventDefault();const E=document.activeElement;E&&W.contains(E)&&E.tagName==="BUTTON"?E.click():W.querySelector('[data-action="confirm"]')?.click()}else l.key==="ArrowDown"?(l.preventDefault(),W.querySelector('[data-action="stage-pick"]')?.focus()):l.key==="m"||l.key==="M"?(l.preventDefault(),W.querySelector('[data-action="mastery"]')?.click()):l.key==="Escape"&&(l.preventDefault(),W.querySelector('[data-action="back"]')?.click());return}if(b==="companion"){const E=Array.from(W.querySelectorAll("[data-companion-id]"));if(l.key==="ArrowLeft"||l.key==="ArrowRight"){l.preventDefault();const B=E.findIndex(Y=>Y.classList.contains("active"));if(E.length>0){const Y=E[(Math.max(0,B)+(l.key==="ArrowRight"?1:-1)+E.length)%E.length];Y.click(),Y.scrollIntoView({inline:"nearest",block:"nearest"})}}else l.key==="Enter"||l.code==="Space"?(l.preventDefault(),W.querySelector('[data-action="start"]')?.click()):l.key==="Escape"&&(l.preventDefault(),W.querySelector('[data-action="back"]')?.click());return}if(b==="stages"){const E=Array.from(W.querySelectorAll("[data-stage-id]")),B=Array.from(W.querySelectorAll("[data-diff-id]"));if(l.key==="ArrowDown"||l.key==="ArrowUp"){l.preventDefault();const Y=E.findIndex(ae=>ae.getAttribute("aria-current")==="true");E.length>0&&(E[(Math.max(0,Y)+(l.key==="ArrowDown"?1:-1)+E.length)%E.length].click(),window.requestAnimationFrame(()=>{W.querySelector('[aria-current="true"]')?.scrollIntoView({block:"nearest"})}))}else if(l.key==="ArrowLeft"||l.key==="ArrowRight"){l.preventDefault();const Y=B.findIndex(ae=>ae.classList.contains("active"));B.length>0&&B[(Math.max(0,Y)+(l.key==="ArrowRight"?1:-1)+B.length)%B.length].click()}else l.key==="Enter"||l.code==="Space"?(l.preventDefault(),W.querySelector('[data-action="start"]')?.click()):l.key==="Escape"&&(l.preventDefault(),W.querySelector('[data-action="back"]')?.click());return}if(b==="training"){const E=Array.from(W.querySelectorAll("[data-upgrade-id]"));if(l.key==="ArrowRight")l.preventDefault(),ht(E,1);else if(l.key==="ArrowLeft")l.preventDefault(),ht(E,-1);else if(l.key==="ArrowDown")l.preventDefault(),ht(E,2);else if(l.key==="ArrowUp")l.preventDefault(),ht(E,-2);else if(l.key==="Enter"||l.code==="Space"){const B=document.activeElement;B&&E.includes(B)&&(l.preventDefault(),B.click())}else l.key==="Escape"&&(l.preventDefault(),W.querySelector('[data-action="back"]')?.click());return}if(b==="result"){l.key==="Enter"||l.code==="Space"?(l.preventDefault(),W.querySelector('[data-action="retry"]')?.click()):l.key==="Escape"&&(l.preventDefault(),W.querySelector('[data-action="title"]')?.click());return}if(b!=="playing"||!$)return;if(l.key==="Escape"||!Pe()&&(l.code==="KeyP"||l.key==="p"||l.key==="P"))l.preventDefault(),$.phase==="paused"?(R.close(),e.setPaused(!1)):$.phase==="playing"&&e.setPaused(!0);else if($.phase==="playing")if(l.code==="Space"){if(l.preventDefault(),Je())return;te.getActiveTip()==="dash"&&Ke("dash"),e.triggerDash()}else(l.key==="e"||l.key==="E")&&(l.preventDefault(),J.setFirstUltHighlight(!1),te.getActiveTip()==="ultimate"&&Ke("ultimate"),e.triggerUltimate())}function hi(l){l.preventDefault()}function fi(l){const m=l.target,_=Z.isOpenModal()||R.isOpenModal()||ke.isOpenModal()||pe.isOpenModal()||De.isOpenModal()||re.isOpenModal()||Se.isOpenModal();if(b==="playing"&&!_&&$?.phase==="playing"){l.preventDefault();return}(!m||!m.closest(".u1-scroll-body, .u1-sheet-body, .u1-mastery-strip, .u1-rank-filter-bar, .u1-login-backdrop, .u1-lu-detail-panel"))&&l.preventDefault()}window.addEventListener("keydown",gi),window.addEventListener("contextmenu",hi),window.addEventListener("wheel",fi,{passive:!1}),ua(Ce),$t(s.settings),et(s.settings),o.recoveredFromCorruption&&fe(a("ui.settings.recoveredToast"));let fa=null;if(e.subscribe&&(fa=e.subscribe(l=>Ft(l))),$&&$.phase!=="idle")Ft($);else{try{const l=new URLSearchParams(window.location.search).get("screen");l==="ending"?(A=!1,b="ending"):l==="credits"?(A=!0,b="ending"):(l==="stages"||l==="characters"||l==="companion"||l==="training"||l==="story")&&(b=l)}catch{}X(),b==="title"&&(Eo()||!c.hasEnteredOnce()&&!_i())?Se.open(Co()?"nickname":"choose"):b==="title"&&Ho()?pe.open(s,t,Me(),c.getConfig(),{scope:_o()}):b==="title"&&!_i()&&si().then(l=>{b==="title"&&!Se.isOpenModal()&&qn(l)&&_e.open()})}return window.__u1Qa={getData:()=>t,getSave:()=>s,showLevelUpOffer:(l,m)=>{h=!0,ce.update(l,s.selectedCharacterId||"huashan",t.characters[s.selectedCharacterId||"huashan"]?.color??"#e58aa5",[{id:"plumSword",name:"매화검",icon:"plumSword",level:4,maxLevel:6,evolved:!1}],[{id:"swiftStep",name:"신법",icon:"swiftStep",level:2,maxLevel:5}],t.skills,m??{showRecommendations:s.settings.showRecommendations!==!1,confirmTwoTap:s.settings.confirmLevelUpTwoTap===!0,hpRatio:.7,bossSoon:!1})},closeLevelUp:()=>{h=!1,ce.update(null)},openAccount:()=>Z.open(),closeAccount:()=>Z.close(),simulateAuthSession:l=>{const m=f().mode;g=l;const _=f();_.displayName&&(s={...s,profile:{nickname:_.displayName,updatedAt:Date.now()}}),Z.refresh(),R.refreshAuth(),(b==="title"||b==="result")&&X(),_.mode!=="google"?k():m!=="google"&&_.mode==="google"&&v()},openScreen:l=>{b=l,X()},openLogin:(l="choose")=>Se.open(l),closeLogin:()=>Se.close(),openSettings:()=>R.open(s.settings,!0),closeSettings:()=>R.close(),openHelp:(l="power")=>re.open(s,t,l),openManual:()=>re.openManual(s,t,{sectId:"huashan",subTab:"sects"}),closeHelp:()=>re.close(),openRecords:(l="achievements")=>ke.open(s,t,l),closeRecords:()=>ke.close(),openRanking:()=>pe.open(s,t,Me(),c.getConfig()),closeRanking:()=>pe.close(),openChangelog:()=>_e.open(),closeChangelog:()=>_e.close(),showBossIntro:l=>ci(l),showResult:l=>{b="result",$={phase:l.victory?"victory":"defeat",characterId:l.characterId,sectColor:t.characters[l.characterId]?.color??"#e58aa5",stageId:l.stageId,difficultyId:l.difficultyId,elapsedSec:l.elapsedSec,stageDurationSec:600,hp:l.victory?100:0,maxHp:100,shield:0,xp:0,xpToNext:100,level:l.level,kills:l.kills,silver:l.silverEarned,weapons:[],passives:[],dash:{cooldownRemaining:0,cooldownMax:3,charges:1,maxCharges:1},ultimate:{id:"petalStorm",name:"만천화우",gauge:0,ready:!1,activeRemaining:0},boss:null,defenseEvent:null,levelUp:null,result:l},X()},triggerAchRibbon:l=>ke.showBrushRibbon(l)},{render(l){Ft(l)},openScreen(l){Re(),y=0,b=l,l==="playing"&&$?Ft($):X()},openSettings(l){l?R.open(s.settings,b!=="playing"):R.close()},openRecords(l="history"){ke.open(s,t,l)},notify(l){l.type==="playerHurt"?Es():l.type==="ultimateCast"?di(a("ui.hud.ultimate"),l.name,l.sectColor):l.type==="evolutionAwaken"?di(a("ui.hud.evolutionAwaken"),l.name,l.sectColor):l.type==="companionAppear"?pa(l.companionId,l.skillName||l.name):l.type==="toast"&&fe(l.text)},destroy(){ne("result"),ne("ranking"),ne("training"),ne("levelup"),ne("hud-silver"),window.removeEventListener("keydown",gi),window.removeEventListener("contextmenu",hi),window.removeEventListener("wheel",fi),r.destroy(),_t.destroy(),Ht.destroy(),St.destroy(),ge(),fa&&fa(),O!==null&&window.clearTimeout(O),ga(),Re(),D!==null&&window.clearTimeout(D),K.remove()}}}export{Ws as L,Qe as g,pr as m,Fe as v};
