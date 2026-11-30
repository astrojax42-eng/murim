import{g as Ye,r as ya,c as ka,i as _t,d as Pe,D as zi,e as wa,M as qa,f as Oa,h as Nt,j as ui,k as Ni,l as Ha,s as Be,m as qi,n as Oi,o as Hi,p as _i,q as re,t as Fi,u as ji,v as Ui,w as Gi,x as Ki,y as Vi,z as Wi,E as Qi}from"./sim-core-BmhETHn2.js";const _a=2,Ae=8,Vt=["취권","매화","청풍","혈월","태극","금강","낙화","백운","천뢰","빙백","비도","적월","운무","자하","흑풍","설매","옥봉","화경","청명","일섬","만천","칠성","현빙","무극","호신","신검","유성","벽력","창공","송풍"],Wt=["소협","낭자","검객","도사","행자","무승","협객","검수","산인","거사","유협","방랑","수사","낭인","고수","제자","검선","풍객","달인","무인","수호","기협","선객","장로","초수","영웅","맹주","신수","의협","화객"],Zi=["운영자","관리자","어드민","시스템","공지","개발자","테스트서버","시발","씨발","씨팔","시팔","병신","븅신","개새","개세","지랄","존나","좆","미친놈","미친년","닥쳐","꺼져","창녀","걸레","섹스","야동","자지","보지","느금","니애미","엠창","한남","한녀","admin","gm","staff","moderator","system","fuck","shit","bitch","asshole","bastard","dick","pussy","porn","sex","nazi","slut"],Yi=/^[가-힣a-zA-Z0-9]+$/;function kt(s){return Array.from(s).length}function He(s){if(s){let t=2166136261;for(let r=0;r<s.length;r+=1)t^=s.charCodeAt(r),t=Math.imul(t,16777619);return`무명객${1e3+(t>>>0)%9e3}`}return`무명객${Math.floor(1e3+Math.random()*9e3)}`}function pi(s){for(let e=0;e<8;e+=1){const t=Vt[Math.floor(Math.random()*Vt.length)]??"매화",a=Wt[Math.floor(Math.random()*Wt.length)]??"소협",r=`${t}${a}`;if(r!==s)return r}return`${Vt[0]}${Wt[0]}`}function Ie(s){const e=typeof s=="string"?s:"",t=kt(e);if(t===0)return{valid:!1,cleaned:e,length:t,error:"닉네임을 입력하시오"};if(/\s/.test(e))return{valid:!1,cleaned:e,length:t,error:"공백은 넣을 수 없다"};if(t<_a)return{valid:!1,cleaned:e,length:t,error:`닉네임은 ${_a}~${Ae}자로 입력하시오`};if(t>Ae)return{valid:!1,cleaned:e,length:t,error:`닉네임은 ${Ae}자 이하로 입력하시오`};if(!Yi.test(e))return{valid:!1,cleaned:e,length:t,error:"한글·영문·숫자만 사용할 수 있다"};const a=e.toLowerCase();for(const r of Zi)if(a.includes(r))return{valid:!1,cleaned:e,length:t,error:"사용할 수 없는 낱말이 포함되어 있다"};return{valid:!0,cleaned:e,length:t}}const Qt="gupa_survivors_account_v1",Dt={googleEnabled:!1,serverLabel:"TEST 서버",buildVersion:"v0.1"};function Xi(s){const e=s??{},t=e.config&&typeof e.config=="object"?e.config:null,a=t?.auth&&typeof t.auth=="object"?t.auth:null;return{googleEnabled:typeof a?.googleEnabled=="boolean"?a.googleEnabled:Dt.googleEnabled,serverLabel:typeof a?.serverLabel=="string"&&a.serverLabel.trim().length>0?a.serverLabel.trim():Dt.serverLabel,buildVersion:typeof a?.buildVersion=="string"&&a.buildVersion.trim().length>0?a.buildVersion.trim():Dt.buildVersion}}function ht(){return`guest_${Math.floor(1e3+Math.random()*9e3)}`}function Zt(){try{const s=window,e=s.__game?.authProvider??s.__game?.auth??s.__GUPA_AUTH_PROVIDER__;if(e&&typeof e=="object")return e}catch{}return null}function At(s,e){const a=((s&&typeof s=="object"&&"code"in s?String(s.code??""):"")||String(e??"")).toLowerCase();return a.includes("popup-closed")||a.includes("cancelled")||a.includes("canceled")?{code:"CANCELLED",message:"로그인이 취소되었다"}:a.includes("popup-blocked")||a.includes("popup_blocked")?{code:"POPUP_BLOCKED",message:"팝업이 막혔다 — 다시 누르시오"}:a.includes("already-in-use")||a.includes("already_linked")?{code:"ALREADY_LINKED",message:"이미 다른 기록과 연결된 구글 계정입니다"}:{code:"ERROR",message:"잠시 후 다시 시도하시오"}}class Ji{config;listeners=new Set;session;constructor(e,t){this.config={...Dt,...e},this.session=this.readStoredSession(t)}getConfig(){return{...this.config}}getSession(){return{...this.session}}hasEnteredOnce(){return this.session.mode!=="none"}async signInGoogle(){const e=Zt();if(e&&typeof e.signInGoogle=="function")try{const t=await e.signInGoogle();if(t.ok){const r=t.session??(typeof e.getSession=="function"?e.getSession():void 0),o=this.session.displayName,n=r?.displayName&&Ie(r.displayName).valid?r.displayName:o,d=!!(t.hasNickname??r?.hasNickname)||!!n&&!/^무명객\d{4}$/.test(n),c={...this.session,...r,mode:"google",displayName:n,hasNickname:d,signedInAt:Date.now()};return this.session=c,this.persistSession(c),this.emit(),{ok:!0,session:this.getSession(),hasNickname:d}}const a=At(t,t.code);return{ok:!1,code:a.code,session:this.getSession(),message:t.message||a.message}}catch(t){const a=At(t);return{ok:!1,code:a.code,session:this.getSession(),message:a.message}}return{ok:!1,code:"ERROR",session:this.getSession(),message:"잠시 후 다시 시도하시오"}}async signInGuest(e){const t=this.session.guestId||ht();let a=this.session.displayName||He(t);if(typeof e=="string"&&e.length>0){const o=Ie(e);o.valid&&(a=o.cleaned)}const r={mode:"guest",displayName:a,guestId:t,signedInAt:Date.now()};return this.session=r,this.persistSession(r),this.emit(),{ok:!0,session:this.getSession()}}async signOut(){const e=Zt();if(e&&typeof e.signOut=="function")try{await e.signOut()}catch{}const t=ht();this.session={mode:"none",displayName:He(t),guestId:t};try{window.localStorage.removeItem(Qt)}catch{}this.emit()}async linkGuestToGoogle(){const e=Zt();if(e&&typeof e.linkGuestToGoogle=="function")try{const t=await e.linkGuestToGoogle();if(t.ok){const r=t.session??(typeof e.getSession=="function"?e.getSession():void 0),o={...this.session,...r,mode:"google",displayName:this.session.displayName||r?.displayName||He(this.session.guestId),hasNickname:!0,signedInAt:Date.now()};return this.session=o,this.persistSession(o),this.emit(),{ok:!0,session:this.getSession(),message:"구글 계정에 연결되었습니다"}}const a=At(t,t.code);return{ok:!1,code:a.code,session:this.getSession(),message:t.message||a.message}}catch(t){const a=At(t);return{ok:!1,code:a.code,session:this.getSession(),message:a.message}}return{ok:!1,code:"ERROR",session:this.getSession(),message:"잠시 후 다시 시도하시오"}}async checkNicknameAvailability(e){const t=Ie(e);return t.valid?{available:!0}:{available:!1,reason:t.error}}async setNickname(e){const t=Ie(e);if(!t.valid)return{ok:!1,error:t.error};const a=await this.checkNicknameAvailability(t.cleaned);if(!a.available)return{ok:!1,error:a.reason||"이미 사용 중인 닉네임이다"};const r=this.session.guestId||ht(),o={...this.session,guestId:r,displayName:t.cleaned};return this.session=o,o.mode!=="none"&&this.persistSession(o),this.emit(),{ok:!0,nickname:t.cleaned}}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(){const e=this.getSession();this.listeners.forEach(t=>{try{t(e)}catch{}})}readStoredSession(e){try{const r=window.localStorage.getItem(Qt);if(r){const o=JSON.parse(r);if(o&&(o.mode==="guest"||o.mode==="google")){const n=typeof o.guestId=="string"&&o.guestId?o.guestId:ht(),d=typeof o.displayName=="string"&&o.displayName!=="게스트"&&Ie(o.displayName).valid?o.displayName:e&&Ie(e).valid?e:He(n);return{mode:o.mode,displayName:d,guestId:n,uid:typeof o.uid=="string"?o.uid:void 0,hasNickname:o.hasNickname,signedInAt:typeof o.signedInAt=="number"?o.signedInAt:Date.now()}}}}catch{}const t=ht();return{mode:"none",displayName:e&&Ie(e).valid?e:He(t),guestId:t}}persistSession(e){try{window.localStorage.setItem(Qt,JSON.stringify(e))}catch{}}}function Yt(s,e){if(!s||typeof s!="object")return null;const t=s;if(typeof t.characterId!="string"||typeof t.stageId!="string")return null;const a=typeof t.elapsedSec=="number"?t.elapsedSec:typeof t.survivalSec=="number"?t.survivalSec:typeof t.clearTimeSec=="number"?t.clearTimeSec:0,r=typeof t.trainingLevels=="number"?Math.max(0,Math.floor(t.trainingLevels)):typeof t.trainingLevelSum=="number"?Math.max(0,Math.floor(t.trainingLevelSum)):void 0;return{id:typeof t.id=="string"&&t.id?t.id:`e1_${e}`,timestamp:typeof t.timestamp=="number"&&Number.isFinite(t.timestamp)?t.timestamp:Date.now(),characterId:t.characterId,companionId:typeof t.companionId=="string"&&t.companionId?t.companionId:null,stageId:t.stageId,difficultyId:typeof t.difficultyId=="string"&&t.difficultyId?t.difficultyId:"normal",victory:!!t.victory,elapsedSec:Math.max(0,a),kills:typeof t.kills=="number"&&Number.isFinite(t.kills)?Math.max(0,Math.floor(t.kills)):0,silverEarned:typeof t.silverEarned=="number"&&Number.isFinite(t.silverEarned)?Math.max(0,Math.floor(t.silverEarned)):0,level:typeof t.level=="number"&&Number.isFinite(t.level)?Math.max(1,Math.floor(t.level)):1,trainingLevels:r,isDaily:!!t.isDaily,isLegacyBuild:!!t.isLegacyBuild,versionUnverified:!!t.versionUnverified,versionNote:typeof t.versionNote=="string"?t.versionNote:void 0}}function es(){const s=[];try{const e=window,t=e.__game?.leaderboard?.recent?.(100);if(Array.isArray(t))for(const r of t){const o=Yt(r,s.length);o&&s.push(o)}const a=e.__game?.getLocalRecords?.();if(Array.isArray(a))for(const r of a){const o=Yt(r,s.length);o&&s.push(o)}if(typeof window<"u"&&window.localStorage){const r=window.localStorage.getItem("gupa_survivors_leaderboard_v1");if(r){const o=JSON.parse(r),n=Array.isArray(o)?o:o&&typeof o=="object"&&Array.isArray(o.entries)?o.entries:[];for(const d of n){const c=Yt(d,s.length);c&&s.push(c)}}}}catch{}return s}function ts(s){const e=new Set,t=new Set,a=[],r=[...es(),...s.bestRecords??[]],o=Object.values(s.upgrades??{}).reduce((n,d)=>n+Math.max(0,Math.floor(d||0)),0);for(const n of r){const d=`${n.characterId}:${n.stageId}:${Math.round(n.elapsedSec)}:${n.kills}:${n.victory?1:0}`;n.id&&e.has(n.id)||t.has(d)||(n.id&&e.add(n.id),t.add(d),a.push({...n,companionId:n.companionId??null,trainingLevels:typeof n.trainingLevels=="number"?n.trainingLevels:o}))}return a}function mt(s,e,t){let r=ts(s).slice();return t.category==="fastestClear"?(r=r.filter(o=>o.victory),t.stageId&&t.stageId!=="all"&&(r=r.filter(o=>o.stageId===t.stageId)),r.sort((o,n)=>o.elapsedSec-n.elapsedSec||n.kills-o.kills||n.timestamp-o.timestamp)):t.category==="bestTime"?(t.stageId&&t.stageId!=="all"&&(r=r.filter(o=>o.stageId===t.stageId)),r.sort((o,n)=>n.elapsedSec-o.elapsedSec||Number(n.victory)-Number(o.victory)||n.kills-o.kills||n.timestamp-o.timestamp)):t.category==="mostKills"?(t.stageId&&t.stageId!=="all"&&(r=r.filter(o=>o.stageId===t.stageId)),r.sort((o,n)=>n.kills-o.kills||n.elapsedSec-o.elapsedSec||n.timestamp-o.timestamp)):(t.characterId&&t.characterId!=="all"&&(r=r.filter(o=>o.characterId===t.characterId)),r.sort((o,n)=>Number(n.victory)-Number(o.victory)||n.elapsedSec-o.elapsedSec||n.kills-o.kills||n.timestamp-o.timestamp)),r.map((o,n)=>({rank:n+1,id:o.id,nickname:e,characterId:o.characterId,companionId:o.companionId??null,stageId:o.stageId,difficultyId:o.difficultyId,victory:o.victory,elapsedSec:o.elapsedSec,kills:o.kills,level:o.level,trainingLevels:o.trainingLevels??0,timestamp:o.timestamp,isMe:!0,isLegacyBuild:!!o.isLegacyBuild,versionUnverified:!!o.versionUnverified,versionNote:o.versionNote||""}))}function as(s,e,t){const a=mt(s,e,{category:"bestTime",stageId:"all"}),r=mt(s,e,{category:"mostKills",stageId:"all"}),o=t.victory?mt(s,e,{category:"fastestClear",stageId:t.stageId}):[],n=h=>h.characterId===t.characterId&&h.stageId===t.stageId&&h.victory===t.victory&&Math.abs(h.elapsedSec-t.elapsedSec)<1.5&&h.kills===t.kills,d=h=>{const b=h.find(n);return b?b.rank:null},c=d(a),u=d(r),p=t.victory?d(o):null;return{totalLocalRuns:a.length,bestTimeRank:c,mostKillsRank:u,fastestClearRank:p,isNewPersonalBest:c===1||u===1||p===1}}const gi="gupa_survivors_coupons_v1",sa=4,Sa=20,is=5,Fa=3e4;function xt(s){return s.replace(/\s+/g,"").toUpperCase().replace(/[^A-Z0-9-]/g,"").slice(0,Sa)}function hi(s){return s.length>=sa&&s.length<=Sa&&/^[A-Z0-9-]+$/.test(s)}function ss(s){return!s||s.length===0?"보상 지급":s.map(e=>e.label?e.label:e.type==="silver"||e.type==="gold"?`은자 ${e.amount.toLocaleString("ko-KR")}냥`:e.type==="reroll"||e.type==="rerollTicket"?`새로고침권 ${e.amount}장`:`${e.type} +${e.amount}`).join(" · ")}function $a(s){const e=[];if(Array.isArray(s.rewards))for(const t of s.rewards)!t||typeof t.amount!="number"||t.amount<=0||e.push({type:t.type==="gold"?"silver":t.type,amount:Math.floor(t.amount),label:t.label});if(e.length===0){const t=Math.floor(s.silver??s.gold??0);t>0&&e.push({type:"silver",amount:t});const a=Math.floor(s.rerolls??0);a>0&&e.push({type:"reroll",amount:a})}return e}function fi(){try{const s=window.localStorage.getItem(gi);if(!s)return[];const e=JSON.parse(s);return Array.isArray(e)?e.filter(t=>!!(t&&typeof t=="object"&&typeof t.prefix4=="string")).slice(0,30):[]}catch{return[]}}function ns(s,e,t=Date.now()){const a=fi(),o=[{prefix4:xt(s).slice(0,4),redeemedAt:t,rewardSummary:ss(e),rewards:e},...a].slice(0,30);try{window.localStorage.setItem(gi,JSON.stringify(o))}catch{}return o}function os(){try{const s=window,e=s.__game?.couponProvider??s.__game?.coupons??s.__GUPA_COUPON_PROVIDER__;if(e&&typeof e.redeem=="function")return e}catch{}return null}async function bi(s){const e=xt(s);if(!hi(e))return{ok:!1,code:e,reason:"invalid_format"};const t=os();if(t)try{const a=await t.redeem(e);return{...a,code:e,rewards:$a(a)}}catch{return{ok:!1,code:e,reason:"error"}}return{ok:!1,code:e,reason:"not_found"}}const rs=[{id:"all",label:"전체"},{id:"survival",label:"생존"},{id:"combat",label:"전투"},{id:"stage",label:"장"},{id:"sect",label:"문파"},{id:"build",label:"빌드"},{id:"event",label:"사건"},{id:"meta",label:"수련"},{id:"challenge",label:"도전"}];let st=null,Xt=null;async function ja(){return st||(Xt||(Xt=fetch("./data/achievements.json",{cache:"no-store"}).then(s=>s.ok?s.json():[]).then(s=>(st=Array.isArray(s)?s:[],st)).catch(()=>(st=[],[]))),Xt)}function ls(){return st??[]}const Ua={rank1:1,rank2:2,rank3:3,rank4:4,rank5:5,rank6:6,rank7:7};function cs(s,e,t){const a=s.condition,r=Math.max(1,a.target??1);let o=0;switch(a.type){case"totalRuns":o=e.stats.totalRuns;break;case"surviveSec":o=Math.floor(e.stats.bestSurvivalSec);break;case"totalClears":o=e.stats.totalClears;break;case"runKills":o=e.stats.bestKills;break;case"totalKills":o=e.stats.totalKills;break;case"clearStage":o=a.stage&&e.clearedStages[a.stage]?.cleared?1:0;break;case"clearStageDifficulty":o=a.stage&&a.difficulty&&e.clearedStages[a.stage]?.clearedDifficulties.includes(a.difficulty)?1:0;break;case"clearDifficulty":o=Object.values(e.clearedStages).some(c=>a.difficulty?c.clearedDifficulties.includes(a.difficulty):!1)?1:0;break;case"clearStagesDifficultyCount":o=Object.values(e.clearedStages).filter(c=>a.difficulty?c.clearedDifficulties.includes(a.difficulty):!1).length;break;case"clearChar":o=a.char&&(e.characterMastery[a.char]?.clears??0)>0?1:0;break;case"uniqueCharClears":o=Object.values(e.characterMastery).filter(c=>c.clears>0).length;break;case"totalEvolutions":o=e.stats.totalEvolutions;break;case"runEvolutions":o=e.stats.bestRunEvolutions;break;case"uniqueEvolutions":o=e.discoveredEvolutions.length;break;case"runLevel":o=e.stats.bestLevel;break;case"eventSuccess":o=a.event?e.stats.eventSuccessCounts[a.event]??0:0;break;case"eventSuccessTotal":o=Object.values(e.stats.eventSuccessCounts).reduce((c,u)=>c+u,0);break;case"trainingLevelsTotal":o=Object.values(e.upgrades).reduce((c,u)=>c+u,0);break;case"trainingMaxedCount":{o=ya(t).filter(u=>ka(e,u.id)>=u.maxLevel).length;break}case"totalGoldEarned":o=e.stats.totalSilverEarned;break;case"anyMasteryRank":{const c=Ua[a.rank??"rank4"]??4;o=Math.max(1,...Object.values(e.characterMastery).map(p=>Ua[Ye(p.score).id]??1))>=c?1:0;break}case"dailyClears":o=e.stats.dailyClears;break;default:o=e.claimedAchievements.includes(s.id)?r:0;break}const n=o>=r,d=e.claimedAchievements.includes(s.id);return{def:s,current:Math.min(r,Math.max(0,o)),target:r,completed:n,claimed:d}}function ds(s,e){if(s.claimedAchievements.includes(e.id))return null;let t=s.silver;const a=[...s.unlockedCharacters];return e.reward.type==="gold"&&typeof e.reward.amount=="number"?t+=Math.max(0,Math.floor(e.reward.amount)):e.reward.type==="unlockCharacter"&&e.reward.id&&(a.includes(e.reward.id)||a.push(e.reward.id)),{...s,updatedAt:Date.now(),silver:t,unlockedCharacters:a,claimedAchievements:[...s.claimedAchievements,e.id]}}const wt=new Map,vt=new Map,yt=new Map,na=new Set,oa=new Set;let ra=!1,Ft=!1,qt={completed:0,total:3,ratio:0,failed:!1,label:"문파를 깨우는 중…"};function us(s){const e=s.replace(/\\/g,"/").replace(/^\/?assets\//,"");if(e.startsWith("story/")&&/\.(webp|png|jpg|jpeg)$/i.test(e)){const t=e.slice(6),a=t.replace(/\.[^.]+$/,"");wt.set(a,`./assets/story/${t}`)}else if(e.startsWith("icons/")&&/\.(webp|png)$/i.test(e)){const t=e.slice(6),a=t.replace(/\.[^.]+$/,"");vt.set(a,`./assets/icons/${t}`)}else if(e.startsWith("portraits/")&&/\.(webp|png|jpg|jpeg)$/i.test(e)){const t=e.slice(10),a=t.replace(/\.[^.]+$/,"");yt.set(a,`./assets/portraits/${t}`)}}function mi(s){if(!(!s||typeof s!="object")){for(const[e,t]of Object.entries(s))if(typeof t=="string")wt.set(e,t.startsWith("/")?t:`./assets/story/${t}`);else if(t&&typeof t=="object"&&typeof t.file=="string"){const a=t.file;wt.set(e,a.startsWith("/")?a:`./assets/story/${a}`)}}}function Pt(s){if(!s||typeof s!="object")return;const e=s;if(Array.isArray(e.files))for(const t of e.files)typeof t=="string"&&us(t);if(Array.isArray(e.story)){for(const t of e.story)if(typeof t=="string"){const a=t.includes(".")?t:`${t}.webp`,r=a.replace(/^.*\/|\.[^.]+$/g,"");wt.set(r,a.startsWith("/")?a:`./assets/story/${a.replace(/^story\//,"")}`)}}else e.story&&typeof e.story=="object"&&mi(e.story);if(Array.isArray(e.icons)){for(const t of e.icons)if(typeof t=="string"){const a=t.includes(".")?t:`${t}.webp`,r=a.replace(/^.*\/|\.[^.]+$/g,"");vt.set(r,a.startsWith("/")?a:`./assets/icons/${a.replace(/^icons\//,"")}`)}}else if(e.icons&&typeof e.icons=="object"){for(const[t,a]of Object.entries(e.icons))if(typeof a=="string")vt.set(t,a.startsWith("/")?a:`./assets/icons/${a}`);else if(a&&typeof a=="object"&&typeof a.file=="string"){const r=a.file;vt.set(t,r.startsWith("/")?r:`./assets/icons/${r}`)}}if(Array.isArray(e.portraits)){for(const t of e.portraits)if(typeof t=="string"){const a=t.includes(".")?t:`${t}.webp`,r=a.replace(/^.*\/|\.[^.]+$/g,"");yt.set(r,a.startsWith("/")?a:`./assets/portraits/${a.replace(/^portraits\//,"")}`)}}else if(e.portraits&&typeof e.portraits=="object"){for(const[t,a]of Object.entries(e.portraits))if(typeof a=="string")yt.set(t,a.startsWith("/")?a:`./assets/portraits/${a}`);else if(a&&typeof a=="object"&&typeof a.file=="string"){const r=a.file;yt.set(t,r.startsWith("/")?r:`./assets/portraits/${r}`)}}}async function ps(s){try{const e=await fetch(s,{cache:"no-store"});return e.ok?await e.json():null}catch{return null}}function xi(){na.forEach(s=>{try{s()}catch{}})}function Jt(s,e,t,a=!1){qt={completed:s,total:Math.max(1,e),ratio:Math.max(0,Math.min(1,s/Math.max(1,e))),failed:a,label:t},oa.forEach(r=>{try{r(qt)}catch{}})}function gs(s){return s(qt),oa.add(s),()=>oa.delete(s)}function hs(){return qt}function fs(){ra=!1,Ft=!1,vi()}function bs(s){Pt(s),Ft&&xi()}function vi(){if(ra||typeof fetch>"u")return;ra=!0;const s=window;s.__GUPA_REGISTER_ASSETS__=bs;const e=s.__GUPA_ASSET_MANIFEST__;e&&Pt(e);const t=[{url:"./assets/story/story.json",label:"강호를 그리는 중…",ingest:c=>mi(c)},{url:"./assets/icons/icons.json",label:"산문과 비급을 불러오는 중…",ingest:c=>Pt(c)},{url:"./assets/sprites/manifest.json",label:"열 문파를 깨우는 중…",ingest:()=>{}}],a=typeof s.__GUPA_ASSET_MANIFEST_URL__=="string"?s.__GUPA_ASSET_MANIFEST_URL__:"";a&&t.push({url:a,label:"전장 기운을 가다듬는 중…",ingest:c=>Pt(c)});let r=0,o=0;const n=t.length;Jt(0,n,"문파를 깨우는 중…",!1);const d=t.map(c=>ps(c.url).then(u=>{u!==null&&(o+=1,c.ingest(u)),r+=1,Jt(r,n,c.label,!1)}));Promise.all(d).then(()=>{Ft=!0,Jt(n,n,"혈월의 밤이 열린다",o===0),xi()})}function Je(s){return Ft?(s(),()=>{}):(na.add(s),()=>na.delete(s))}function Le(s){return wt.get(s)??null}function yi(s){return vt.get(s)??null}function nt(s){return yt.get(s)??null}function i(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function he(s){const e=Math.max(0,Math.floor(s)),t=Math.floor(e/60),a=e%60;return`${String(t).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function H(s){return Math.round(s).toLocaleString("ko-KR")}function We(s){const e=Math.max(0,Math.round(s));return e>=1e6?`${(e/1e6).toFixed(1)}백만`:e>=1e4?`${(e/1e4).toFixed(1)}만`:e.toLocaleString("ko-KR")}function la(s,e){const t=Math.max(0,Math.min(e,s));return`${"★".repeat(t)}${"☆".repeat(Math.max(0,e-t))}`}function ot(s){const e=s.replace("#","");if(e.length!==6)return"#ffffff";const t=parseInt(e.slice(0,2),16),a=parseInt(e.slice(2,4),16),r=parseInt(e.slice(4,6),16);return(.299*t+.587*a+.114*r)/255>.62?"#121622":"#ffffff"}function et(s,e){const t=s.replace("#","");if(t.length!==6)return`rgba(229, 138, 165, ${e})`;const a=parseInt(t.slice(0,2),16),r=parseInt(t.slice(2,4),16),o=parseInt(t.slice(4,6),16);return`rgba(${a}, ${r}, ${o}, ${e})`}function St(s){return s&&s.replace(/고정 시드/g,"오늘 판 번호").replace(/쿨다운/g,"재사용 대기")}function Ga(s,e=12){if(s&&typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate(e)}catch{}}const ms={heukpung:"화산의 매화가 붉은 달 아래 시드는 꼴을 보러 왔다.",blackWind:"화산의 매화가 붉은 달 아래 시드는 꼴을 보러 왔다.",boss_blackwind:"화산의 매화가 붉은 달 아래 시드는 꼴을 보러 왔다.",cheonmyeon:"천 개의 얼굴 중 어느 것이 진짜인지 죽기 전에 맞춰 보거라.",boss_thousandface:"천 개의 얼굴 중 어느 것이 진짜인지 죽기 전에 맞춰 보거라.",cheolhyeol:"쇠보다 단단한 몸으로 소림의 산문을 짓밟아 주마.",boss_ironrakshasa:"쇠보다 단단한 몸으로 소림의 산문을 짓밟아 주마.",eumyang:"음과 양이 뒤집히는 밤, 무당의 검도 부러지리라.",boss_yinyangtwins:"음과 양이 뒤집히는 밤, 무당의 검도 부러지리라.",boss_poisoncrone:"독안개가 금정을 덮기 전에 숨을 거두게 해 주마.",boss_corpseking:"천 년 무덤의 주인을 깨운 대가를 치르거라.",boss_bloodbutterfly:"대숲의 안개 속에서 붉은 날개에 베여 보아라.",boss_ghostbow:"호수 위에서 내 화살비를 피할 곳은 없다.",boss_mountainbear:"협곡째로 무너뜨려 짓이겨 주마.",boss_leftenvoy:"교주 앞을 지나가려면 내 시체를 넘어라.",boss_bloodlord:"백 년의 봉인은 끝났다. 구파일방의 모든 산문을 피로 물들이리라."};function xs(){return`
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
  `}class vs{el;t;timer=null;unsubManifest=null;constructor(e){this.t=e,this.el=document.createElement("div"),this.el.className="u1-boss-intro-layer",this.el.style.display="none",this.el.setAttribute("aria-live","assertive")}show(e){this.hide();const t=e.id.startsWith("miniboss_")||e.id.includes("midboss")||e.id.startsWith("elite_"),a=e.introLine&&e.introLine.trim()||ms[e.id]||(t?this.t("ui.bossIntro.midBossQuote"):this.t("ui.bossIntro.defaultQuote")),r=t||e.id.startsWith("boss_")?e.id:`boss_${e.id}`,o=t?this.t("ui.hud.midBossTag"):this.t("ui.hud.bossTag");this.el.classList.toggle("is-midboss",t),this.el.innerHTML=`
      <div class="u1-boss-intro-card ${t?"midboss":""}" role="status" data-boss-id="${i(e.id)}">
        <div class="u1-boss-intro-portrait" data-ref="bossPortrait">
          ${xs()}
        </div>
        <div class="u1-boss-intro-copy">
          <div class="u1-boss-intro-seal">
            <span class="u1-boss-intro-dot"></span>
            <span>${i(o)}</span>
          </div>
          <div class="u1-boss-intro-name">${i(e.name)}</div>
          <div class="u1-boss-intro-quote">“${i(a)}”</div>
        </div>
      </div>
    `,this.el.style.display="flex";const n=this.el.querySelector('[data-ref="bossPortrait"]'),d=()=>{if(!n||!n.isConnected)return;const c=nt(`${r}_face`)??nt(r)??nt(e.id);if(!c||n.querySelector("img"))return;const u=document.createElement("img");u.className="u1-boss-intro-img",u.alt=e.name,u.decoding="async";const p=()=>{u.classList.add("loaded"),n.classList.add("has-real-portrait"),n.querySelector(".u1-boss-crest-svg")?.remove()};u.onload=p,u.onerror=()=>{n.classList.remove("has-real-portrait"),u.remove()},u.src=c,n.appendChild(u),u.complete&&u.naturalWidth>0&&p()};this.unsubManifest=Je(d),this.timer=window.setTimeout(()=>{this.hide()},t?2200:2600)}hide(){this.timer!==null&&(window.clearTimeout(this.timer),this.timer=null),this.unsubManifest&&(this.unsubManifest(),this.unsubManifest=null),this.el.style.display="none",this.el.innerHTML=""}destroy(){this.hide(),this.el.remove()}}const ys=["huashan","shaolin","gaibang","wudang","emei","zhongnan","qingcheng","diancang","kongtong","kunlun"],X={huashan:{id:"huashan",name:"서하",sect:"화산파",title:"매화검수",gender:"f",weaponName:"장검",playstyle:"쾌검·출혈 중첩·치명타",difficulty:1,color:"#e58aa5",secondaryColor:"#2a2427",stats:{maxHp:90,moveSpeed:3.2,critChance:.15},startSkill:"plumSword",sectSkill:"fallingPetals",ultimate:"petalStorm",sprite:"huashan",unlock:{type:"default"}},shaolin:{id:"shaolin",name:"혜강",sect:"소림사",title:"무승",gender:"m",weaponName:"봉",playstyle:"360도 휩쓸기·밀쳐내기·단단함",difficulty:1,color:"#d98a3c",secondaryColor:"#4c2c16",stats:{maxHp:130,moveSpeed:3,damageTakenMult:.9},startSkill:"arhatStaff",sectSkill:"ironBell",ultimate:"buddhaPalm",sprite:"shaolin",unlock:{type:"default"}},gaibang:{id:"gaibang",name:"막동",sect:"개방",title:"취걸",gender:"m",weaponName:"타구봉·술병",playstyle:"불 장판·행운·은자",difficulty:1,color:"#6b9952",secondaryColor:"#5a4431",stats:{maxHp:110,moveSpeed:3.2,luck:1.2,greed:1.15},startSkill:"drunkenStaff",sectSkill:"begging",ultimate:"dragonPalm",sprite:"gaibang",unlock:{type:"default"}},wudang:{id:"wudang",name:"청허",sect:"무당파",title:"도사",gender:"m",weaponName:"송문검",playstyle:"도는 검기·태극 장판(느려짐·반사)",difficulty:2,color:"#4e6b9c",secondaryColor:"#eceae4",stats:{maxHp:100,moveSpeed:3.2,cooldown:.92,duration:1.15},startSkill:"taijiSword",sectSkill:"yinYangZone",ultimate:"wuji",sprite:"wudang",unlock:{type:"clearStage",stage:"ch01"}},emei:{id:"emei",name:"연화",sect:"아미파",title:"검객",gender:"f",weaponName:"세검·아미자",playstyle:"적 사이를 튀는 연쇄·회복",difficulty:2,color:"#a884c9",secondaryColor:"#d9d8e2",stats:{maxHp:95,moveSpeed:3.2,regen:.3},startSkill:"goldenNeedle",sectSkill:"buddhaLight",ultimate:"radiantLight",sprite:"emei",unlock:{type:"clearStage",stage:"ch02"}},zhongnan:{id:"zhongnan",name:"윤도",sect:"종남파",title:"검진사",gender:"m",weaponName:"쌍검",playstyle:"땅에 꽂는 검진(설치)·진 안에서 강함",difficulty:2,color:"#348c84",secondaryColor:"#1f2326",stats:{maxHp:100,moveSpeed:3.1,summonDurationMult:1.25},startSkill:"swordArray",sectSkill:"arrayEye",ultimate:"myriadSwords",sprite:"zhongnan",unlock:{type:"clearStage",stage:"ch03"}},qingcheng:{id:"qingcheng",name:"소율",sect:"청성파",title:"풍검",gender:"f",weaponName:"연검",playstyle:"돌아오는 바람 칼날·적 모으기",difficulty:2,color:"#46a88a",secondaryColor:"#eef3f1",stats:{maxHp:100,moveSpeed:3.2,projSpeed:1.15,pickup:1.44},startSkill:"windBlade",sectSkill:"whirlwind",ultimate:"stormThunder",sprite:"qingcheng",unlock:{type:"clearStage",stage:"ch04"}},diancang:{id:"diancang",name:"위진",sect:"점창파",title:"사일검",gender:"m",weaponName:"세장검",playstyle:"먼 적·정예 저격, 일직선 관통",difficulty:3,color:"#d48238",secondaryColor:"#25314d",stats:{maxHp:90,moveSpeed:3.2,eliteDamageMult:1.25},startSkill:"sunPiercer",sectSkill:"weakSpot",ultimate:"settingSun",sprite:"diancang",unlock:{type:"clearStage",stage:"ch05"}},kongtong:{id:"kongtong",name:"철우",sect:"공동파",title:"권사",gender:"m",weaponName:"맨주먹(철 팔찌)",playstyle:"체력을 깎아 폭발, 맞을수록 강함",difficulty:3,color:"#a63a35",secondaryColor:"#8d5b3e",stats:{maxHp:140,moveSpeed:3.1,armor:2},startSkill:"heartbreakerFist",sectSkill:"reverseBlood",ultimate:"bloodRampage",sprite:"kongtong",unlock:{type:"clearStage",stage:"ch06"}},kunlun:{id:"kunlun",name:"설아",sect:"곤륜파",title:"운룡객",gender:"f",weaponName:"한광검",playstyle:"질주할수록 강함·번개 직선 베기",difficulty:3,color:"#5faee3",secondaryColor:"#e6eff7",stats:{maxHp:85,moveSpeed:3.6,stillDamagePenalty:.2},startSkill:"lightningSlash",sectSkill:"cloudDragonStep",ultimate:"eightFoldDragon",sprite:"kunlun",unlock:{type:"clearStage",stage:"ch07"}}},rt={plumSword:"매화검",fallingPetals:"낙화",petalStorm:"만천화우",arhatStaff:"나한봉",ironBell:"금종조",buddhaPalm:"금강 여래장",drunkenStaff:"취타봉",begging:"동냥",dragonPalm:"용음 파천장",taijiSword:"태극검",yinYangZone:"양의진",wuji:"무극",goldenNeedle:"금정자",buddhaLight:"불광",radiantLight:"불광 보조",swordArray:"검진",arrayEye:"진안",myriadSwords:"만검귀종",windBlade:"청풍인",whirlwind:"선풍",stormThunder:"풍뢰",sunPiercer:"사일검",weakSpot:"약점 간파",settingSun:"낙일",heartbreakerFist:"파심권",reverseBlood:"역혈",bloodRampage:"혈기 폭주",lightningSlash:"섬전참",cloudDragonStep:"운룡보",eightFoldDragon:"운룡 팔전"},ks={ch01:["혈풍 선봉장","흑도 부관"],ch02:["백면 암살두목","화약 총관"],ch03:["철갑 파문승","혈철 수문장"],ch04:["음기 주술장","양염 호법"],ch05:["녹독 약사","만독 총독"],ch06:["석관 강시장","음혼 부적사"],ch07:["대숲 배신자","적접 호위장"],ch08:["창산 저격장","철시 총대장"],ch09:["황토 철권장","균열 거한"],ch10:["한빙 마검장","설풍 호법장"],ch11:["적월 제단장","혈천 친위총장"]},Me=[{id:"ch01",order:1,name:"화산 매화림",guardianSect:"화산파",bossName:"흑풍도객",storyLine:"붉은 달이 뜨고 첫 습격. 산문 앞 매화림을 지켜라.",durationSec:600,playableInCurrentBuild:!0},{id:"ch02",order:2,name:"낙양 밤 저잣거리",guardianSect:"개방",bossName:"천면귀",storyLine:"거지들 소문으로 열 곳이 동시에 당했음을 안다.",durationSec:600,playableInCurrentBuild:!0},{id:"ch03",order:3,name:"숭산 소림 산문",guardianSect:"소림사",bossName:"철혈나찰",storyLine:"장경각을 노리는 무리. 봉인의 정체가 드러난다.",durationSec:600,playableInCurrentBuild:!0},{id:"ch04",order:4,name:"무당 해검지",guardianSect:"무당파",bossName:"음양쌍귀",storyLine:"봉인은 열 산문의 기운으로 서 있었다.",durationSec:600,playableInCurrentBuild:!0},{id:"ch05",order:5,name:"아미 금정",guardianSect:"아미파",bossName:"독수모모",storyLine:"독안개 속 다친 제자들을 지키는 밤.",durationSec:600,playableInCurrentBuild:!0},{id:"ch06",order:6,name:"종남 옛 능 숲",guardianSect:"종남파",bossName:"시해왕",storyLine:"강시의 근원인 옛 무덤을 봉쇄하라.",durationSec:600,playableInCurrentBuild:!0},{id:"ch07",order:7,name:"청성 대숲",guardianSect:"청성파",bossName:"혈접부인",storyLine:"안개 낀 대숲과 문파 안의 배신자.",durationSec:600,playableInCurrentBuild:!0},{id:"ch08",order:8,name:"점창 창산 호숫가",guardianSect:"점창파",bossName:"귀궁",storyLine:"물 위의 싸움과 쏟아지는 화살비.",durationSec:600,playableInCurrentBuild:!0},{id:"ch09",order:9,name:"공동 황토 협곡",guardianSect:"공동파",bossName:"파산거웅",storyLine:"무너지는 협곡, 봉인이 반쯤 깨진다.",durationSec:600,playableInCurrentBuild:!0},{id:"ch10",order:10,name:"곤륜 설산",guardianSect:"곤륜파",bossName:"혈천 좌사",storyLine:"봉인지 바로 앞. 열 제자가 모인다.",durationSec:600,playableInCurrentBuild:!0},{id:"ch11",order:11,name:"혈월 봉인지",guardianSect:"구파일방 전원",bossName:"혈천교주",storyLine:"마지막 밤. 20분 특별 결전.",durationSec:1200,playableInCurrentBuild:!0}];function Ma(s,e,t){const a=Me.find(b=>b.id===s)??Me[0],r=e?.[s],o=r?.duration||a.durationSec||600,n=r?.bossAt||o,d=r?.boss||`boss_${s}`,c=r?.boss&&t?.[r.boss]?.name||a.bossName,u=[],p=r?.midBosses,h=ks[s]??["첫 소두목","둘째 소두목"];return Array.isArray(p)&&p.length>0?p.forEach((b,f)=>{const x=t?.[b.enemy]?.name||h[f]||`소두목 ${f+1}`;u.push({atSec:Math.max(1,Math.round(b.at)),enemyId:b.enemy,name:x,kind:"midboss",ordinal:f+1})}):(u.push({atSec:180,enemyId:`miniboss_${s}_a`,name:t?.[`miniboss_${s}_a`]?.name||h[0],kind:"midboss",ordinal:1}),u.push({atSec:390,enemyId:`miniboss_${s}_b`,name:t?.[`miniboss_${s}_b`]?.name||h[1],kind:"midboss",ordinal:2})),u.push({atSec:Math.max(1,Math.round(n)),enemyId:d,name:c,kind:"boss",ordinal:0}),u.sort((b,f)=>b.atSec-f.atSec),u}function ws(s){const e=Math.max(1,Math.round(s)),t=Math.floor(e/60),a=e%60;return t<=0?`${a}초`:a===0?`${t}분`:`${t}분 ${a}초`}function lt(s){const e=[];for(const t of ys){const a=X[t],r=s?.[t];e.push({...a,...r??{},id:t,stats:r?.stats?{...r.stats}:{...a.stats},unlock:r?.unlock??a.unlock})}return e}function Ss(s){return Me.map(e=>{const t=s?.[e.id];return t?{...e,name:t.name||e.name,durationSec:t.duration||e.durationSec,playableInCurrentBuild:!0}:e})}function Re(s){const e=Me.find(t=>t.id===s);return e?`${e.order}장 ${e.name}`:s}function L(s,e=20){const t=`width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;switch(s){case"pause":return`<svg ${t}><rect x="6.5" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" stroke="none"/><rect x="13.7" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" stroke="none"/></svg>`;case"play":return`<svg ${t}><path d="M7.5 4.8L19.5 12L7.5 19.2Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`;case"back":return`<svg ${t}><path d="M15 5l-7 7 7 7"/></svg>`;case"chevronLeft":return`<svg ${t}><path d="M15 6l-6 6 6 6"/></svg>`;case"chevronRight":return`<svg ${t}><path d="M9 6l6 6-6 6"/></svg>`;case"check":return`<svg ${t}><path d="M5 12.5l4.5 4.5L19 7.5" stroke-width="2.4"/></svg>`;case"close":return`<svg ${t}><path d="M6 6l12 12M18 6L6 18"/></svg>`;case"settings":return`<svg ${t}><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.2M12 19v2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M2.8 12H5M19 12h2.2M5.2 18.8l1.6-1.6M17.2 6.8l1.6-1.6"/></svg>`;case"records":return`<svg ${t}><path d="M6 4h9a3 3 0 0 1 3 3v13l-6-3-6 3V7a3 3 0 0 1 3-3z"/><path d="M9.5 9h5M9.5 12.5h3.5"/></svg>`;case"dash":return`<svg ${t}><path d="M4 15c3-5 7-8 14-9-2 5-4 8-8 10"/><path d="M5 19c4-1 8-2 13-1"/><path d="M3 10h5"/></svg>`;case"ultimate":return`<svg ${t}><path d="M12 2.5l2.5 5.9 6.3 1.2-4.6 4.3 1.2 6.3L12 17l-5.4 3.2 1.2-6.3-4.6-4.3 6.3-1.2z" fill="currentColor" opacity="0.22"/><path d="M12 2.5l2.5 5.9 6.3 1.2-4.6 4.3 1.2 6.3L12 17l-5.4 3.2 1.2-6.3-4.6-4.3 6.3-1.2z"/></svg>`;case"moon":return`<svg ${t}><path d="M19.5 14.2A7.8 7.8 0 0 1 9.8 4.5a7.8 7.8 0 1 0 9.7 9.7z" fill="currentColor" stroke="none"/></svg>`;case"sun":return`<svg ${t}><circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none"/><path d="M12 2.5v2.6M12 18.9v2.6M5.2 5.2l1.8 1.8M17 17l1.8 1.8M2.5 12h2.6M18.9 12h2.6M5.2 18.8L7 17M17 7l1.8-1.8"/></svg>`;case"skull":return`<svg ${t}><path d="M5 11a7 7 0 1 1 14 0c0 2.5-1.2 4.3-2.5 5.2V19a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-2.8C6.2 15.3 5 13.5 5 11z" fill="currentColor" opacity="0.16"/><path d="M5 11a7 7 0 1 1 14 0c0 2.5-1.2 4.3-2.5 5.2V19a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-2.8C6.2 15.3 5 13.5 5 11z"/><circle cx="9.2" cy="11.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="14.8" cy="11.5" r="1.2" fill="currentColor" stroke="none"/></svg>`;case"silver":return`<svg ${t}><circle cx="12" cy="12" r="8.2" fill="currentColor" opacity="0.2"/><circle cx="12" cy="12" r="8.2"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.8"/></svg>`;case"lock":return`<svg ${t}><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`;case"reroll":return`<svg ${t}><path d="M20 11a8 8 0 1 0-2.1 5.4"/><path d="M20 4v7h-7"/></svg>`;case"banish":return`<svg ${t}><circle cx="12" cy="12" r="8.5"/><path d="M6.5 6.5l11 11"/></svg>`;case"beacon":return`<svg ${t}><path d="M8 20h8M9.5 20l1-8h3l1 8"/><path d="M12 3c2 2.4 3 4.3 2 6.2-.7 1.3-3.3 1.3-4 0-1-1.9 0-3.8 2-6.2z" fill="currentColor" opacity="0.3"/><path d="M12 3c2 2.4 3 4.3 2 6.2-.7 1.3-3.3 1.3-4 0-1-1.9 0-3.8 2-6.2z"/></svg>`;case"ally":return`<svg ${t}><circle cx="12" cy="7.5" r="3.2"/><path d="M5.5 19.5c.8-3.6 3.2-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/></svg>`;case"plaque":return`<svg ${t}><rect x="4" y="6" width="16" height="12" rx="2"/><path d="M8 10h8M9 14h6"/></svg>`;case"ward":return`<svg ${t}><polygon points="12,3 20,12 12,21 4,12"/><circle cx="12" cy="12" r="2.3" fill="currentColor" stroke="none"/></svg>`;case"training":return`<svg ${t}><path d="M5 19L19 5M14 5h5v5"/><path d="M7.5 13.5l3 3M4.5 16.5l3 3"/></svg>`;case"arrow":return`<svg ${t}><path d="M12 4l6 8h-4v8h-4v-8H6z" fill="currentColor" stroke="none"/></svg>`;case"chest":return`<svg ${t}><rect x="3.5" y="7" width="17" height="12" rx="2.2" fill="currentColor" opacity="0.2"/><rect x="3.5" y="7" width="17" height="12" rx="2.2"/><path d="M3.5 11.5h17M10.5 11.5v2.5h3v-2.5"/></svg>`;case"download":return`<svg ${t}><path d="M12 4v11M8 11l4 4 4-4M5 19h14"/></svg>`;case"upload":return`<svg ${t}><path d="M12 15V4M8 8l4-4 4 4M5 19h14"/></svg>`;case"fullscreen":return`<svg ${t}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>`;case"musicOn":return`<svg ${t}><path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5" fill="currentColor" opacity="0.28"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5" fill="currentColor" opacity="0.28"/><circle cx="17.5" cy="16" r="2.5"/></svg>`;case"musicOff":return`<svg ${t}><path d="M9 18V9.5M9 6l11-2v9.5" opacity="0.6"/><circle cx="6.5" cy="18" r="2.5" opacity="0.6"/><circle cx="17.5" cy="16" r="2.5" opacity="0.6"/><path d="M3.5 3.5l17 17" stroke-width="2.3"/></svg>`;case"sfxOn":return`<svg ${t}><path d="M11 5L6 9H3v6h3l5 4V5z" fill="currentColor" opacity="0.25"/><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.8a9 9 0 0 1 0 12.4"/></svg>`;case"sfxOff":return`<svg ${t}><path d="M11 5L6 9H3v6h3l5 4V5z" opacity="0.6"/><path d="M3.5 3.5l17 17" stroke-width="2.3"/></svg>`;case"plumSword":case"plum24":case"petalStorm":case"fallingPetals":return`<svg ${t}><path d="M4 20L19 5M14 5h5v5"/><circle cx="16.5" cy="14.5" r="2.2" fill="currentColor" opacity="0.4"/><circle cx="9" cy="8" r="1.8" fill="currentColor" opacity="0.4"/></svg>`;case"arhatStaff":case"shaolinStaff":case"buddhaPalm":case"ironBell":case"staff":return`<svg ${t}><path d="M5 19L19 5" stroke-width="2.5"/><circle cx="12" cy="12" r="7.5" stroke-dasharray="4 3"/></svg>`;case"drunkenStaff":case"fireBomb":case"flame":return`<svg ${t}><path d="M12 3c3.5 3.6 5.5 6.8 4.2 10.6A5.6 5.6 0 0 1 12 19a5.6 5.6 0 0 1-4.2-5.4C6.8 10 9 6.6 12 3z" fill="currentColor" opacity="0.28"/><path d="M12 3c3.5 3.6 5.5 6.8 4.2 10.6A5.6 5.6 0 0 1 12 19a5.6 5.6 0 0 1-4.2-5.4C6.8 10 9 6.6 12 3z"/></svg>`;case"taijiSword":case"swordOrbit":case"orbit":return`<svg ${t}><circle cx="12" cy="12" r="8"/><path d="M12 4a4 4 0 0 1 0 8 4 4 0 0 0 0 8"/><circle cx="12" cy="8" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="16" r="1.2" fill="currentColor" stroke="none"/></svg>`;case"flyingDagger":case"chainDart":case"projSpeed":return`<svg ${t}><path d="M4 18l5-5m0 0l9-7-7 9m-2-2l4 4"/></svg>`;case"palmWind":case"fistGale":case"lionRoar":case"heavyBlade":case"area":return`<svg ${t}><path d="M4 12h8M12 6c4 1.5 6 4 6 6s-2 4.5-6 6"/><path d="M15 4c3.5 2 5 4.7 5 8s-1.5 6-5 8" opacity="0.55"/></svg>`;case"guardAura":case"ironShirt":case"armor":return`<svg ${t}><path d="M12 3l7 3v5.5c0 4.6-3 7.8-7 9.5-4-1.7-7-4.9-7-9.5V6z" fill="currentColor" opacity="0.2"/><path d="M12 3l7 3v5.5c0 4.6-3 7.8-7 9.5-4-1.7-7-4.9-7-9.5V6z"/></svg>`;case"thunderTalisman":case"lightningSlash":case"crit":return`<svg ${t}><path d="M13 2L5 13h6l-1 9 9-12h-6z" fill="currentColor" opacity="0.24"/><path d="M13 2L5 13h6l-1 9 9-12h-6z"/></svg>`;case"frostPalm":return`<svg ${t}><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><circle cx="12" cy="12" r="2.4"/></svg>`;case"poisonMist":return`<svg ${t}><circle cx="9" cy="14" r="4" fill="currentColor" opacity="0.22"/><circle cx="15" cy="13" r="4.5" fill="currentColor" opacity="0.22"/><path d="M6 16a3.5 3.5 0 0 1 2-6.5 4.5 4.5 0 0 1 8.5 1A3.2 3.2 0 0 1 18 16.5H6z"/></svg>`;case"afterimage":case"lightStep":case"speed":case"swiftBlade":case"cooldown":return`<svg ${t}><path d="M3 8h10M5 12h13M7 16h11"/><path d="M16 9l4 3-4 3"/></svg>`;case"innerPower":case"might":return`<svg ${t}><circle cx="12" cy="12" r="3.5" fill="currentColor" opacity="0.3"/><circle cx="12" cy="12" r="7.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22"/></svg>`;case"meditation":case"regen":case"longevity":case"hp":case"revival":return`<svg ${t}><path d="M12 20s-7-4.4-7-10a4.2 4.2 0 0 1 7-3.1A4.2 4.2 0 0 1 19 10c0 5.6-7 10-7 10z" fill="currentColor" opacity="0.22"/><path d="M12 20s-7-4.4-7-10a4.2 4.2 0 0 1 7-3.1A4.2 4.2 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`;case"absorb":case"pickup":return`<svg ${t}><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/><path d="M5 12a7 7 0 0 1 7-7M19 12a7 7 0 0 1-7 7M8 12a4 4 0 0 1 4-4M16 12a4 4 0 0 1-4 4"/></svg>`;case"chain":case"fate":case"growth":case"startLevel":return`<svg ${t}><path d="M12 3l2.2 4.8L19 9l-3.6 3.5.9 5-4.3-2.4-4.3 2.4.9-5L5 9l4.8-1.2z"/></svg>`;case"greed":return`<svg ${t}><circle cx="12" cy="12" r="8" fill="currentColor" opacity="0.2"/><circle cx="12" cy="12" r="8"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.8"/></svg>`;default:return`<svg ${t}><path d="M5 19L18 6M14 5l5 5M6 14l4 4"/></svg>`}}function $s(s,e,t="#e6ecf8"){const a={huashan:`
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
    `},r=a[s]??a.huashan;return`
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
      ${r}
    </svg>
  `}function Ms(){return`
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
  `}const zt=new Map;function Es(s,e="hero"){const t=e==="avatar"?"_face":"";return`./assets/portraits/${encodeURIComponent(s)}${t}.webp`}function me(s,e,t,a,r,o=!1){const n=Es(s,a),d=zt.get(n);let c="u1-portrait-avatar";a==="fullbleed"?c="u1-portrait-fullbleed":a==="hero"&&(c="u1-portrait-hero-box"),o&&(c+=" locked");const u=d==="missing"?"":`<img class="u1-portrait-img ${d==="loaded"?"loaded":""}" data-portrait-src="${i(n)}" alt="${i(r)}" decoding="async" />`;return`
    <div class="${c}" style="--p-color:${i(e)}">
      <div class="u1-portrait-fallback">${$s(s,e,t)}</div>
      ${u}
    </div>
  `}function Ce(s){s.querySelectorAll("img[data-portrait-src]").forEach(t=>{const a=t.dataset.portraitSrc;if(!a)return;const r=zt.get(a);if(r==="missing"){t.remove();return}if(r==="loaded"){t.src=a,t.classList.add("loaded"),t.parentElement?.classList.add("has-photo");return}const o=()=>{zt.set(a,"loaded"),t.isConnected&&(t.classList.add("loaded"),t.parentElement?.classList.add("has-photo"))};t.onload=o,t.onerror=()=>{zt.set(a,"missing"),t.isConnected&&t.remove()},t.src=a,t.complete&&t.naturalWidth>0&&o()})}const Ls=["ui.guide.dash","ui.guide.move.pc","ui.guide.autoAttack","ui.guide.ultimate","ui.guide.levelUp","ui.guide.evolution","ui.guide.telegraph","ui.guide.qiCharge","ui.guide.postDash","ui.guide.event.beacon","ui.guide.event.ally","ui.guide.event.plaque","ui.guide.event.ward"],Ka=["빠르게 쓸어넘겨 경공으로 회피하고, 절초가 차면 E 키로 펼치시오.","무공 6성과 짝 심법을 모은 뒤 비급 상자를 열면 오의로 각성한다.","잠시 멈춰 서면 기운이 모여 다음 공격이 한층 강해진다.","경공 회피 직후 이어지는 첫 타격에 강한 일격이 실린다.","동행 없이 독행으로 출진하면 은자·경험·절초 충전 보너스를 얻는다.","동행 문파를 데려가면 절기 60%를 공유하고 3분마다 합격기로 돕는다.","화산파는 빠른 쾌검과 출혈 매화 폭발로 몰려드는 적을 베어 넘긴다.","소림사는 묵직한 봉술과 금종조 방어로 버티기에 능하다.","바닥에 붉은 예고선이 뜨면 곧 강한 공격이 떨어진다. 경공으로 피하시오.","봉화대·사형제·현판·결계석 사건을 지켜 내면 은자와 비급 상자를 얻는다."];function ki(s){const e=new Set,t=[];for(const a of Ls){let r=s(a);a==="ui.guide.dash"&&r.includes("경공 단추로")&&(r=Ka[0]),r&&r!==a&&!e.has(r)&&(e.add(r),t.push(r))}for(const a of Ka)e.has(a)||(e.add(a),t.push(a));return t}function Va(s,e){return s>=100?"혈월의 밤이 열린다":e&&s>8&&s<98?e:s<28?"문파를 깨우는 중…":s<58?"강호를 그리는 중…":s<86?"산문과 비급을 불러오는 중…":"혈월 아래 결전을 준비하는 중…"}function Cs(){try{const s=new URLSearchParams(window.location.search);if(s.get("splash")==="1"||s.get("splash")==="true")return!0;const e=["char","stage","bot","t","god","rule","perf","stacktest","screen"];for(const t of e)if(s.has(t))return!1;return!0}catch{return!0}}function Ts(s,e,t=!1){const a=document.getElementById("boot-loader");if(!Cs())return a&&(a.classList.add("boot-hidden"),a.remove()),{setReduceMotion(){},setExternalProgress(){},showError(){},dismiss(){},destroy(){}};let r=!1,o=null,n=!1;try{const F=new URLSearchParams(window.location.search);r=F.get("splash")==="1"||F.get("splash")==="true";const B=F.get("splashPct");if(r&&B!==null&&B!==""){const m=Number(B);Number.isFinite(m)&&(o=Math.max(0,Math.min(100,m)))}n=F.get("loaderError")==="1"}catch{}const d=a??document.createElement("div");a||(d.id="boot-loader",d.setAttribute("role","status"),d.setAttribute("aria-live","polite"),d.innerHTML=`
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
    `,document.body.appendChild(d)),d.classList.remove("boot-hidden"),d.classList.toggle("reduce-motion",t);const c=d.querySelector("#boot-fill"),u=d.querySelector("#boot-pct"),p=d.querySelector("#boot-stage"),h=d.querySelector("#boot-slow"),b=d.querySelector("#boot-retry"),f=d.querySelector("#boot-tip"),x=ki(e);let y=Math.floor(Date.now()/3200)%x.length;f&&x[y]&&(f.textContent=x[y]);let k=!1,S=!1,T=!1,C=o!==null?o:12,E=o!==null?o:22,$=Va(C),v=null,w=null,R=null,P=null,G=null,I=null;const j=window,W=j.__GUPA_BOOT_START_MS__??Date.now();typeof j.__GUPA_BOOT_SLOW_TIMER__=="number"&&(window.clearTimeout(j.__GUPA_BOOT_SLOW_TIMER__),j.__GUPA_BOOT_SLOW_TIMER__=void 0);const Z=()=>{const F=Math.max(0,Math.min(100,C)),B=Math.round(F);c&&(c.style.width=`${F.toFixed(1)}%`),u&&(u.textContent=`${B}%`),p&&!S&&(p.textContent=Va(B,$))},J=F=>{S=!0,p&&(p.textContent=F||"불러오기에 실패했습니다. 통신 상태를 확인해 주세요."),h&&h.classList.remove("visible"),b&&b.classList.add("visible")},le=()=>{k||S||(k=!0,E=100,C=100,$="혈월의 밤이 열린다",Z(),v!==null&&(window.cancelAnimationFrame(v),v=null),P!==null&&(window.clearTimeout(P),P=null),G!==null&&(window.clearInterval(G),G=null),w=window.setTimeout(()=>{d.classList.add("boot-fade-out"),R=window.setTimeout(()=>{d.remove()},310)},180))},ce=()=>{if(k||S)return;if(o!==null){C=o,Z();return}const F=T?100:Math.min(96,Math.max(E,C+.08)),B=F-C;if(Math.abs(B)>.05?C+=B*(T?.24:.12):C=F,Z(),T&&C>=99.4&&!r){le();return}v=window.requestAnimationFrame(ce)},ae=Math.max(50,8e3-(Date.now()-W));P=window.setTimeout(()=>{!k&&!S&&h&&h.classList.add("visible")},ae),x.length>1&&f&&(G=window.setInterval(()=>{k||!f.isConnected||(f.classList.add("swapping"),window.setTimeout(()=>{y=(y+1)%x.length,f.textContent=x[y],f.classList.remove("swapping")},210))},3200));const se=F=>{if(k||o!==null)return;if(F.failed){J();return}const B=20+F.ratio*75;E=Math.max(E,B),$=F.label};se(hs());const q=gs(se),_=Je(()=>{S||(T=!0,o===null&&(E=100,r||(I=window.setTimeout(le,260))))}),ee=F=>{if(k||o!==null)return;const B=F.detail;if(B){if(B.error){J(B.error);return}typeof B.ratio=="number"&&Number.isFinite(B.ratio)&&(E=Math.max(E,Math.max(0,Math.min(100,B.ratio*100)))),B.stage&&($=B.stage)}};return window.addEventListener("gupa:load-progress",ee),b?.addEventListener("click",F=>{F.stopPropagation(),S=!1,b.classList.remove("visible"),h&&h.classList.remove("visible"),E=20,C=15,$="다시 불러오는 중…",Z(),fs(),v=window.requestAnimationFrame(ce)}),Z(),n?J():v=window.requestAnimationFrame(ce),{setReduceMotion(F){d.classList.toggle("reduce-motion",F)},setExternalProgress(F,B){k||o!==null||(E=Math.max(E,Math.max(0,Math.min(100,F*100))),B&&($=B))},showError(F){J(F)},dismiss(){le()},destroy(){k=!0,q(),_(),window.removeEventListener("gupa:load-progress",ee),v!==null&&window.cancelAnimationFrame(v),w!==null&&window.clearTimeout(w),R!==null&&window.clearTimeout(R),P!==null&&window.clearTimeout(P),G!==null&&window.clearInterval(G),I!==null&&window.clearTimeout(I),d.remove()}}}class As{el;t;active=!1;displayedPct=0;targetPct=0;shownAt=0;readyPending=!1;rafId=null;slowTimer=null;fadeTimer=null;maxSafetyTimer=null;fillEl=null;pctEl=null;stageEl=null;slowEl=null;retryBtn=null;constructor(e){this.t=e,this.el=document.createElement("div"),this.el.className="u1-chap-loader",this.el.style.display="none",this.el.setAttribute("role","status"),this.el.setAttribute("aria-live","polite")}isActive(){return this.active}show(e){this.clearTimers(),this.active=!0,this.readyPending=!1,this.displayedPct=10,this.targetPct=42,this.shownAt=Date.now();const t=Me.find(b=>b.id===e.stageId)??Me[0],a=e.data.characters[e.characterId]??X[e.characterId]??X.huashan,r=e.companionId?e.data.characters[e.companionId]??X[e.companionId]??null:null,o=this.t(`ui.stageSelect.diff.${e.difficultyId}`),n=Le(`${e.stageId}_1`)??Le(`${e.stageId}_thumb`),d=ki(this.t),c=d[Math.floor(Date.now()/1e3)%d.length]??d[0],u=me(e.characterId,a.color,a.secondaryColor,"avatar",a.name),p=r&&e.companionId?`<div class="u1-chap-ally-chip" style="--ally-color:${i(r.color)}">
           <span class="u1-chap-ally-avatar">${me(e.companionId,r.color,r.secondaryColor,"avatar",r.name)}</span>
           <span>동행 · ${i(r.sect)} ${i(r.name)}</span>
         </div>`:'<div class="u1-chap-ally-chip solo"><span>독행 출진</span></div>';this.el.innerHTML=`
      <div class="u1-chap-loader-bg"${n?` style="background-image:url('${i(n)}')"`:""} aria-hidden="true"></div>
      <div class="u1-chap-loader-vignette" aria-hidden="true"></div>
      <div class="u1-chap-loader-center">
        <div class="u1-chap-portrait-ring" style="--sect-color:${i(a.color)}">
          ${u}
        </div>
        <div class="u1-chap-order-pill">제 ${t.order} 장 · ${i(o)}</div>
        <div class="u1-chap-title">${i(t.name)}</div>
        <div class="u1-chap-sect-sub">${i(a.sect)} ${i(a.name)}</div>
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
        <span class="boot-tip-text">${i(c)}</span>
      </div>
    `,Ce(this.el),this.fillEl=this.el.querySelector('[data-ref="fill"]'),this.pctEl=this.el.querySelector('[data-ref="pct"]'),this.stageEl=this.el.querySelector('[data-ref="stage"]'),this.slowEl=this.el.querySelector('[data-ref="slow"]'),this.retryBtn=this.el.querySelector('[data-ref="retry"]'),this.retryBtn?.addEventListener("click",()=>{e.onRetry?e.onRetry():window.location.reload()}),this.el.classList.remove("visible","leaving"),this.el.style.display="flex",window.requestAnimationFrame(()=>{this.active&&this.el.classList.add("visible")}),this.slowTimer=window.setTimeout(()=>{this.active&&this.slowEl&&this.slowEl.classList.add("visible")},8e3),this.maxSafetyTimer=window.setTimeout(()=>{this.active&&this.markReady()},12e3);const h=()=>{if(!this.active)return;const f=(this.readyPending?100:Math.min(92,Math.max(this.targetPct,this.displayedPct+.45)))-this.displayedPct;this.displayedPct+=Math.abs(f)>.1?f*(this.readyPending?.28:.14):f;const x=Math.max(0,Math.min(100,Math.round(this.displayedPct)));if(this.fillEl&&(this.fillEl.style.width=`${this.displayedPct.toFixed(1)}%`),this.pctEl&&(this.pctEl.textContent=`${x}%`),this.stageEl&&(x>=100?this.stageEl.textContent="출진 준비 완료":x>=65?this.stageEl.textContent="강호와 적 무리를 배치하는 중…":this.stageEl.textContent="전장으로 향하는 중…"),this.readyPending&&this.displayedPct>=99.2&&Date.now()-this.shownAt>=320){this.fadeOutAndHide();return}this.rafId=window.requestAnimationFrame(h)};this.rafId=window.requestAnimationFrame(h)}markReady(){!this.active||this.readyPending||(this.readyPending=!0,this.targetPct=100)}showError(e){this.active&&(this.stageEl&&(this.stageEl.textContent=e||"전장을 불러오지 못했습니다."),this.slowEl&&this.slowEl.classList.remove("visible"),this.retryBtn&&this.retryBtn.classList.add("visible"))}hideImmediate(){this.clearTimers(),this.active=!1,this.readyPending=!1,this.el.classList.remove("visible","leaving"),this.el.style.display="none",this.el.innerHTML=""}fadeOutAndHide(){this.clearTimers(),this.active=!1,this.fillEl&&(this.fillEl.style.width="100%"),this.pctEl&&(this.pctEl.textContent="100%"),this.stageEl&&(this.stageEl.textContent="출진 준비 완료"),this.el.classList.remove("visible"),this.el.classList.add("leaving"),this.fadeTimer=window.setTimeout(()=>{this.el.style.display="none",this.el.classList.remove("leaving"),this.el.innerHTML=""},310)}clearTimers(){this.rafId!==null&&(window.cancelAnimationFrame(this.rafId),this.rafId=null),this.slowTimer!==null&&(window.clearTimeout(this.slowTimer),this.slowTimer=null),this.fadeTimer!==null&&(window.clearTimeout(this.fadeTimer),this.fadeTimer=null),this.maxSafetyTimer!==null&&(window.clearTimeout(this.maxSafetyTimer),this.maxSafetyTimer=null)}destroy(){this.hideImmediate(),this.el.remove()}}function ea(s,e){return typeof s!="number"||!Number.isFinite(s)?e:s>1&&s<4?Math.round((s-1)*100):s>0&&s<=1?Math.round(s*100):s>=4?Math.round(s):e}function wi(s){const e=s??{},t=e.companion&&typeof e.companion=="object"?e.companion:null,a=(e.soloBonus&&typeof e.soloBonus=="object"?e.soloBonus:null)??(e.solo&&typeof e.solo=="object"?e.solo:null)??(t?.soloBonus&&typeof t.soloBonus=="object"?t.soloBonus:null),r=a?.silverPct??a?.goldBonus??a?.silverBonus??a?.greedBonus??a?.goldMult??a?.silverMult,o=a?.xpPct??a?.xpBonus??a?.growthBonus??a?.xpMult??a?.growthMult,n=a?.ultPct??a?.ultChargeBonus??a?.ultBonus??a?.ultChargeMult??a?.ultGaugeMult??a?.ultMult,d=typeof t?.intervalSec=="number"&&t.intervalSec>0?t.intervalSec:180,c=typeof t?.skillScale=="number"&&t.skillScale>0?t.skillScale:.6;return{silverPct:ea(r,25),xpPct:ea(o,10),ultPct:ea(n,15),intervalMin:Math.max(1,Math.round(d/60)),skillScalePct:Math.round(c*100)}}const Rs={huashan:"처치 시 60% 위력 매화 꽃잎 폭발 연쇄",shaolin:"주기적으로 피격 1회 방어와 60% 충격파",gaibang:"은자와 회복 만두 획득량 +12%",wudang:"주기적 60% 태극 감속과 투사체 반사 장판",emei:"65처치마다 60% 체력 회복과 보호막",zhongnan:"진영·합격 중 60% 피해와 방어 강화",qingcheng:"주기적으로 적을 모으는 60% 회오리 장판",diancang:"연속 적중 시 60% 약점 피해 누적",kongtong:"잃은 체력 비례 60% 공격력·공격 속도 상승",kunlun:"경공 경로에 60% 빙결·뇌전 장판 생성"};function ca(s,e){const t=s.id??"",a=s.sectSkill,r=e.skills[a],o=r?.name||rt[a]||a,n=typeof s.companionDesc=="string"&&s.companionDesc.trim()||Rs[t]||r?.desc||"문파 절기를 60% 위력으로 함께 시전한다";return{skillName:o,desc:n}}function Is(s,e,t,a,r,o,n){const d=lt(t.characters),c=d.find(I=>I.id===a)??d[0],u=_t(),p=wi(t.meta),h=d.filter(I=>I.id!==c.id),b=h.filter(I=>u||Pe(e,I.id,I)),f=Math.max(0,h.length-b.length),x=r&&b.some(I=>I.id===r)?b.find(I=>I.id===r)??null:null,y=x?x.color:"#f5b95b",k=et(y,.36),S=ot(y),T=me(c.id,c.color,c.secondaryColor,"avatar",c.name),C=x?me(x.id,x.color,x.secondaryColor,"avatar",x.name):`<div class="u1-comp-solo-emblem" aria-hidden="true">${L("ultimate",26)}</div>`;let E=o("ui.companion.noneName"),$=o("ui.companion.noneSub"),v=`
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
  `,w=o("ui.companion.noneDesc");if(x){const I=ca(x,t),j=t.skills[x.ultimate]?.name||rt[x.ultimate]||"합격기";E=`${x.sect} ${x.name}`,$=`${x.title??""} · 절초 ${j}`,v=`
      <div class="u1-comp-badges">
        <span class="u1-comp-skill-pill">${i(o("ui.companion.sharedSkillLabel"))} (${p.skillScalePct}%) · <strong>${i(I.skillName)}</strong></span>
        <span class="u1-comp-joint-pill">${p.intervalMin}분마다 합격기</span>
      </div>
    `,w=I.desc}const R=x===null,P=[`
      <button
        type="button"
        class="u1-comp-tile u1-comp-tile-solo ${R?"active":""}"
        style="--tile-color:#f5b95b"
        data-companion-id=""
        aria-pressed="${R}"
      >
        <div class="u1-comp-tile-avatar solo">${L("ultimate",20)}</div>
        <div class="u1-comp-tile-sect">${i(o("ui.companion.noneName"))}</div>
        <div class="u1-comp-tile-solo-stats">은자+${p.silverPct}% · 경험+${p.xpPct}%</div>
        <div class="u1-comp-tile-joint solo">절초 충전 +${p.ultPct}%</div>
      </button>
    `,...b.map(I=>{const j=x?.id===I.id,W=ca(I,t);return`
        <button
          type="button"
          class="u1-comp-tile ${j?"active":""}"
          style="--tile-color:${i(I.color)}"
          data-companion-id="${i(I.id)}"
          aria-pressed="${j}"
        >
          <div class="u1-comp-tile-avatar">
            ${me(I.id,I.color,I.secondaryColor,"avatar",I.name)}
          </div>
          <div class="u1-comp-tile-sect">${i(I.sect)} ${i(I.name)}</div>
          <div class="u1-comp-tile-skill">절기 · ${i(W.skillName)}</div>
          <div class="u1-comp-tile-joint">${p.intervalMin}분마다 합격기</div>
        </button>
      `})].join(""),G=f>0?`<div class="u1-comp-lock-hint">${L("lock",12)} <span>미해금 ${f}문파 · ${i(o("ui.companion.unlockHint"))}</span></div>`:"";s.innerHTML=`
    <div
      class="u1-screen u1-modern-bg u1-companion-screen"
      style="--sect-color:${i(y)};--sect-glow:${k};--sect-contrast:${S}"
    >
      <header class="u1-topbar">
        <button type="button" class="u1-icon-circle-btn" data-action="back" aria-label="${i(o("ui.common.back"))}">
          ${L("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${i(o("ui.companion.heading"))}</div>
          <div class="u1-topbar-sub">${i(o("ui.companion.sub"))}</div>
        </div>
        <span class="u1-silver-chip" style="color:${i(c.color)}">${i(c.name)}</span>
      </header>

      <div class="u1-comp-body">
        <section class="u1-comp-pair-card ${x?"has-ally":"solo"}">
          <div class="u1-comp-pair-visual">
            <div class="u1-comp-pair-slot">
              <div class="u1-comp-big-avatar" style="--ring-color:${i(c.color)}">${T}</div>
              <span class="u1-comp-slot-label">${i(c.sect)} ${i(c.name)}</span>
            </div>

            <div class="u1-comp-pair-link" aria-hidden="true">
              <span class="u1-comp-link-line"></span>
              <span class="u1-comp-link-mark">${x?"동행":"독행"}</span>
              <span class="u1-comp-link-line"></span>
            </div>

            <div class="u1-comp-pair-slot">
              <div class="u1-comp-big-avatar ${x?"":"solo-crest"}" style="--ring-color:${i(y)}">${C}</div>
              <span class="u1-comp-slot-label">${i(x?`${x.sect} ${x.name}`:o("ui.companion.noneName"))}</span>
            </div>
          </div>

          <div class="u1-comp-detail">
            <div class="u1-comp-detail-head">
              <div class="u1-comp-detail-title">${i(E)}</div>
              <div class="u1-comp-detail-sub">${i($)}</div>
            </div>
            ${v}
            <p class="u1-comp-detail-desc">${i(w)}</p>
          </div>
        </section>

        <div class="u1-section-label" style="margin:6px 4px 2px">
          ${i(o("ui.companion.listLabel"))} (독행 + ${b.length}/${h.length})
        </div>

        <div class="u1-comp-strip" role="radiogroup" aria-label="${i(o("ui.companion.listLabel"))}">
          ${P}
        </div>

        ${G}
      </div>

      <footer class="u1-char-cta-bar u1-comp-cta-bar">
        <button type="button" class="u1-btn u1-btn-glass u1-char-stage-btn" data-action="stage-pick">
          <span class="u1-char-stage-label">${i(Re(e.selectedStageId).replace(/^\d+장\s*/,""))}</span>
          <span class="u1-char-stage-sub">${i(o(`ui.stageSelect.diff.${e.selectedDifficultyId}`))} · 변경</span>
        </button>
        <button type="button" class="u1-btn u1-btn-cta u1-grow" data-action="start">
          ${L("play",18)}
          <span>${i(o("ui.companion.startRun"))}</span>
        </button>
      </footer>
    </div>
  `,Ce(s),s.querySelector('[data-action="back"]')?.addEventListener("click",n.onBack),s.querySelector('[data-action="stage-pick"]')?.addEventListener("click",n.onPickStage),s.querySelector('[data-action="start"]')?.addEventListener("click",()=>{n.onStartRun(x?.id??null)}),s.querySelectorAll("[data-companion-id]").forEach(I=>{I.addEventListener("click",()=>{const j=I.dataset.companionId??"";n.onSelectCompanion(j.length>0?j:null)})})}function Bs(s,e){const t=s.closest("#app");if(!t)return{destroy(){}};t.querySelector(".u1-desktop-frame")?.remove();const a=document.createElement("div");a.className="u1-desktop-frame",a.setAttribute("aria-hidden","true"),a.innerHTML=`
    <div class="u1-desktop-blur-bg" data-ref="blurBg"></div>
    <div class="u1-desktop-vignette"></div>

    <aside class="u1-desktop-side left">
      <div class="u1-desktop-brand">
        <div class="u1-desktop-seal">${i(e("ui.game.sealText"))}</div>
        <div class="u1-desktop-title">${i(e("ui.game.titleMain"))}</div>
        <div class="u1-desktop-sub">${i(e("ui.game.titleSub"))}</div>
      </div>

      <div class="u1-desktop-card">
        <div class="u1-desktop-card-title">${i(e("ui.desktop.menuKeysTitle"))}</div>
        <div class="u1-key-row"><kbd>↑↓←→</kbd><span>${i(e("ui.desktop.keyNav"))}</span></div>
        <div class="u1-key-row"><kbd>Enter</kbd><span>${i(e("ui.desktop.keyConfirm"))}</span></div>
        <div class="u1-key-row"><kbd>Esc</kbd><span>${i(e("ui.desktop.keyBack"))}</span></div>
        <div class="u1-key-row"><kbd>1 · 2 · 3</kbd><span>${i(e("ui.desktop.keyLevelUp"))}</span></div>
        <div class="u1-key-row"><kbd>R</kbd><span>${i(e("ui.desktop.keyReroll"))}</span></div>
      </div>
    </aside>

    <aside class="u1-desktop-side right">
      <div class="u1-desktop-card">
        <div class="u1-desktop-card-title">${i(e("ui.desktop.combatKeysTitle"))}</div>
        <div class="u1-key-row"><kbd>WASD</kbd><span>${i(e("ui.desktop.keyMove"))}</span></div>
        <div class="u1-key-row"><kbd>빠르게 끌기 · Space</kbd><span>${i(e("ui.controls.dash"))}</span></div>
        <div class="u1-key-row"><kbd>E</kbd><span>${i(e("ui.desktop.keyUltimate"))}</span></div>
        <div class="u1-key-row"><kbd>Esc / P</kbd><span>${i(e("ui.desktop.keyPause"))}</span></div>
        <div class="u1-key-row"><kbd>M</kbd><span>${i(e("ui.controls.mute"))}</span></div>
        <div class="u1-key-row"><kbd>정지</kbd><span>${i(e("ui.controls.qiChargeLabel"))}</span></div>
        <div class="u1-key-row"><kbd>회피 직후</kbd><span>${i(e("ui.controls.postDashLabel"))}</span></div>
      </div>

      <div class="u1-desktop-tip">
        <div class="u1-desktop-tip-k">${i(e("ui.desktop.tipTitle"))}</div>
        <div class="u1-desktop-tip-v">${i(e("ui.desktop.tipBody"))}</div>
      </div>
    </aside>
  `,t.insertBefore(a,t.firstChild);const r=a.querySelector('[data-ref="blurBg"]'),o=Je(()=>{if(!r||!r.isConnected)return;const n=Le("title")??Le("ch01_1");n&&(r.style.backgroundImage=`url("${n}")`,r.classList.add("has-art"))});return{destroy(){o(),a.remove()}}}const Ds={"ui.game.titleMain":"구파일방","ui.game.titleSub":"혈월의 밤","ui.game.tagline":"해가 뜰 때까지만 버텨라. 그러면 봉인이 선다.","ui.game.sealText":"혈월","ui.common.back":"뒤로","ui.common.close":"닫기","ui.common.confirm":"확인","ui.common.cancel":"취소","ui.common.max":"최고","ui.common.locked":"잠김","ui.common.silverUnit":"냥","ui.common.countUnit":"회","ui.common.secUnit":"초","ui.common.minUnit":"분","ui.common.levelPrefix":"레벨","ui.common.starSuffix":"성","ui.common.cleared":"수호 완료","ui.common.bestRecord":"최고 기록","ui.title.start":"시작","ui.title.training":"수련장","ui.title.settings":"설정","ui.title.records":"기록","ui.title.tabPlay":"출전","ui.title.unlockedSects":"해금 문파","ui.title.silverOwned":"보유 은자","ui.title.bestTime":"최고 생존","ui.title.canUpgrade":"강화 가능","ui.records.title":"강호 기록","ui.records.tabHistory":"전적","ui.records.tabCodex":"도감","ui.records.tabAchieve":"업적","ui.records.tabDaily":"일일","ui.records.totalRuns":"총 출전","ui.records.totalClears":"수호 성공","ui.records.totalKills":"누적 처치","ui.records.bestSurvival":"최고 생존","ui.records.recentRuns":"최근 전적","ui.records.empty":"아직 기록된 밤이 없다. 첫 산문을 지켜 보시오.","ui.records.emptyTitle":"아직 지켜 낸 밤이 없다","ui.records.emptySub":"첫 산문을 지켜 내면 전적과 최고 기록이 여기에 쌓인다.","ui.records.emptyCta":"첫 출전 하러 가기","ui.records.victory":"수호 성공","ui.records.defeat":"패배","ui.codex.weapons":"무공","ui.codex.passives":"심법","ui.codex.evolutions":"오의","ui.codex.enemies":"적·마두","ui.codex.foundLabel":"발견 {found} / {total}","ui.codex.unknownEnemy":"전투에서 만나면 기록된다","ui.codex.unknownSkill":"레벨업에서 익히면 기록된다","ui.codex.unknownEvo":"6성 무공과 짝 심법 각성 시 기록된다","ui.achieve.progress":"{done} / {total} 달성","ui.achieve.done":"달성","ui.achieve.claimed":"수령 완료","ui.achieve.claimBtn":"보상 받기","ui.daily.heading":"오늘의 일일 도전","ui.daily.seedLabel":"오늘 판 번호","ui.daily.ruleLabel":"오늘의 규칙","ui.daily.startBtn":"오늘의 도전 출전","ui.daily.clearedTag":"오늘 완료","ui.daily.bestToday":"오늘 최고 기록","ui.daily.notTried":"아직 도전 전","ui.daily.titleChip":"일일 도전","ui.pause.evoGuideTitle":"오의 가능 조합","ui.pause.evoReady":"짝 보유","ui.pause.evoAwakened":"각성 완료","ui.pause.evoMissing":"필요: {partner}","ui.result.oneMore":"한 판 더","ui.result.newRecordTime":"최고 생존 신기록!","ui.result.newRecordKills":"최다 처치 신기록!","ui.result.summaryTitle":"이번 판 요약","ui.result.bestSkill":"가장 센 무공","ui.result.maxCombo":"최대 연속 처치","ui.result.damageTaken":"받은 피해","ui.result.unlockProgressTitle":"해금·경지 진행","ui.result.masteryNext":"{cur} → {next}","ui.result.masteryMax":"{cur} (최고 경지)","ui.result.nextSectUnlock":"다음 문파 · {sect}","ui.hud.comboUnit":"연참","ui.hud.bossPhase1Tag":"1단계","ui.hud.bossPhase2Tag":"2단계 · 분노 각성","ui.hud.dailyRuleBadge":"오늘 규칙 · {title}","ui.hud.dashLocked":"금지","ui.hud.ultimateCooldown":"대기","ui.bossIntro.defaultQuote":"붉은 달 아래, 오늘 밤 이 산문은 무너진다.","ui.result.nextStepsTitle":"다음 할 일","ui.result.nextUnlockedLabel":"새로 열림","ui.result.nextTrainReady":"수련 가능","ui.result.nextTrainWait":"다음 수련","ui.result.nextGoalLabel":"다음 목표","ui.result.goTrainingShort":"수련장 ›","ui.tip.dash.short":"경공(Space)으로 짧은 무적 회피!","ui.tip.ultimate.short":"절초(E) 준비 완료! 눌러 필살기 발동","ui.tip.levelUp.short":"카드 1장을 골라 익히시오 · 6성 무공+짝 심법으로 오의 각성","ui.tip.chest.short":"비급 상자 획득! 조건이 맞으면 오의로 각성한다","ui.levelup.evoPartnerBadge":"오의 짝","ui.levelup.evoPartnerLine":"짝 · {weapon}","ui.levelup.evoPartnerLineSimple":"짝 · {weapon}","ui.levelup.passiveSlotWarn":"심법 {used}/6칸 · 오의 짝 미보유: {missing}","ui.levelup.lastPassiveSlot":"마지막 심법 칸!","ui.settings.pwaSection":"화면·앱","ui.settings.fullscreen":"전체 화면","ui.settings.exitFullscreen":"전체 화면 끝","ui.settings.installApp":"홈 화면에 설치","ui.settings.exportSave":"저장 내보내기","ui.settings.importSave":"저장 가져오기","ui.settings.exportDone":"저장 파일을 내려받고 복사했다","ui.settings.importHint":"내보낸 저장 파일을 고르거나 아래에 붙여 넣으시오","ui.settings.importFile":"저장 파일 고르기","ui.settings.importApply":"가져오기 적용","ui.settings.importSuccess":"저장 기록을 불러왔다","ui.settings.importError":"올바른 저장 파일이 아니다","ui.training.shortBy":"{diff}냥 부족","ui.settings.accessSection":"접근성","ui.settings.textScale":"글자 크기","ui.settings.textScale.normal":"보통","ui.settings.textScale.large":"크게","ui.settings.textScale.xlarge":"매우 크게","ui.settings.colorblindRim":"적 테두리 색 (색약 보조)","ui.settings.rim.red":"붉은색","ui.settings.rim.orange":"주황","ui.settings.rim.cyan":"청록","ui.settings.rim.yellow":"노랑","ui.tip.skip":"확인","ui.tip.never":"다시 보지 않기","ui.tip.dash.title":"경공 (Space)","ui.tip.dash.body":"짧게 질주하며 0.25초 무적이 된다. 적에게 둘러싸였을 때 눌러 빠져나가시오.","ui.tip.ultimate.title":"절초 준비 완료 (E)","ui.tip.ultimate.body":"내공이 가득 찼다! 절초 단추를 눌러 문파 필살기로 적을 쓸어 버리시오.","ui.tip.levelUp.title":"무공 선택","ui.tip.levelUp.body":"카드 하나를 눌러 익히시오. 6성 무공과 짝 심법이 모이면 오의로 각성한다. 재추첨·제외는 수련장에서 열린다.","ui.tip.chest.title":"비급 상자","ui.tip.chest.body":"정예를 쓰러뜨려 얻은 상자다. 오의 조건이 맞으면 여기서 오의로 각성한다.","ui.story.skip":"건너뛰기","ui.story.next":"다음","ui.story.tapToNext":"화면을 눌러 넘기기 ›","ui.story.begin":"산문으로 출전","ui.story.replay":"이야기","story.ch01.cut1":"백 년 만에 가장 붉은 달이 화산 위로 떠올랐다.","story.ch01.cut2":"장문인과 장로들이 봉인을 붙잡으려 폐관에 든 사이, 혈천교 무리가 산문으로 밀려온다.","story.ch01.cut3":"매화검을 쥔 제자만 산문 앞에 남았다. 해가 뜰 때까지만 버텨야 한다.","story.ch01.outro":"흑풍도객이 쓰러지자 매화림 너머로 붉은 달이 기울고 첫 새벽빛이 스며들었다.","ui.charSelect.heading":"문파 고르기","ui.charSelect.subheading":"좌우로 넘겨 제자를 고르시오","ui.charSelect.difficulty":"난이도","ui.charSelect.weapon":"무기","ui.charSelect.mastery":"경지","ui.charSelect.startSkill":"시작 무공","ui.charSelect.sectSkill":"문파 절기","ui.charSelect.ultimate":"절초","ui.charSelect.statAttack":"공격력","ui.charSelect.statSurvive":"생존력","ui.charSelect.statMobility":"기동력","ui.charSelect.nextStage":"장 고르기","ui.charSelect.quickPlay":"바로 출전","ui.charSelect.changeStage":"장·난이도","ui.charSelect.lockedBtn":"아직 해금되지 않음","ui.charSelect.unlockDefault":"기본 해금","ui.charSelect.unlockStage":"{stage} 수호 완료 시 해금","ui.charSelect.portraitPlaceholder":"초상 준비 중","ui.stageSelect.heading":"장 고르기","ui.stageSelect.subheading":"붉은 달이 덮친 산문을 향해","ui.stageSelect.mapProgress":"산문 수호 {cleared} / {total}장","ui.mastery.title":"문파 경지","ui.mastery.sub":"삼류에서 현경까지 문파 비전을 깨우시오","ui.mastery.traitsTitle":"경지별 문파 특성","ui.mastery.traitOpen":"열림","ui.mastery.traitLocked":"잠김","ui.result.traitUnlockBanner":"경지 특성 열림 · {name} ({desc})","ui.desktop.menuKeysTitle":"메뉴 조작","ui.desktop.keyNav":"이동 · 선택","ui.desktop.keyConfirm":"확인 · 출전","ui.desktop.keyBack":"뒤로 · 닫기","ui.desktop.keyLevelUp":"레벨업 선택","ui.desktop.keyReroll":"재추첨","ui.desktop.combatKeysTitle":"전투 조작","ui.desktop.keyMove":"이동 (방향키 가능)","ui.desktop.keyDash":"경공 (짧은 무적)","ui.desktop.keyUltimate":"문파 절초","ui.desktop.keyPause":"일시정지","ui.desktop.tipTitle":"오의 각성 비결","ui.desktop.tipBody":"무공 6성과 짝 심법을 모은 뒤 비급 상자를 열면 오의로 각성한다.","ui.stageSelect.difficultyLabel":"난이도","ui.stageSelect.diff.normal":"보통","ui.stageSelect.diff.master":"고수","ui.stageSelect.diff.lethal":"생사","ui.stageSelect.diffDesc.normal":"표준 혈천교 무리 · 은자 ×1.0","ui.stageSelect.diffDesc.master":"강한 적 · 빠른 몰림 · 은자 ×1.4","ui.stageSelect.diffDesc.lethal":"마두 2페이즈 각성 · 은자 ×2.0","ui.stageSelect.bossLabel":"마두","ui.stageSelect.guardianLabel":"산문 제자","ui.stageSelect.durationLabel":"하룻밤","ui.stageSelect.startRun":"밤을 지키러 가기","ui.stageSelect.stageLockedHint":"이전 장을 먼저 지켜 내야 열린다","ui.stageSelect.preparingHint":"준비 중","ui.hud.pause":"일시정지","ui.hud.kills":"처치","ui.hud.silver":"은자","ui.hud.dash":"경공","ui.hud.ultimate":"절초","ui.hud.ultimateReady":"발동","ui.hud.watch.haesi":"해시","ui.hud.watch.jasi":"자시","ui.hud.watch.chuksi":"축시","ui.hud.watch.insi":"인시","ui.hud.watch.myosi":"묘시","ui.hud.bossPhase2":"분노 각성","ui.hud.bossTag":"마두 출현","ui.hud.eventTag":"수호 사건","ui.hud.event.beacon":"봉화대 지키기","ui.hud.event.ally":"사형제 구하기","ui.hud.event.plaque":"현판 되찾기","ui.hud.event.ward":"결계석 세우기","ui.hud.eventSuccess":"수호 성공!","ui.hud.eventFailed":"수호 실패","ui.hud.weaponsLabel":"무공","ui.hud.passivesLabel":"심법","ui.hud.evolutionAwaken":"오의 각성","ui.levelup.title":"무공 수련","ui.levelup.subtitle":"레벨 {level} 도달","ui.levelup.queueMore":"연속 +{count}","ui.levelup.badgeNew":"새 무공","ui.levelup.badgeNewPassive":"새 심법","ui.levelup.badgeUpgrade":"강화","ui.levelup.badgeEvolve":"오의 가능","ui.levelup.badgeAwaken":"오의 각성","ui.levelup.badgeSect":"문파 절기","ui.levelup.evolvePair":"짝 · {partner}","ui.levelup.reroll":"재추첨","ui.levelup.banish":"제외","ui.levelup.banishActiveHint":"제외할 카드를 누르시오","ui.levelup.banishCardBtn":"제외","ui.levelup.selectHint":"카드를 눌러 바로 선택","ui.pause.title":"잠시 숨 고르기","ui.pause.resume":"이어하기","ui.pause.settings":"설정","ui.pause.abandon":"포기하기","ui.pause.abandonConfirm":"정말 포기할까요?","ui.pause.equippedWeapons":"지닌 무공","ui.pause.equippedPassives":"지닌 심법","ui.pause.emptySlot":"비어 있음","ui.pause.statMight":"내공","ui.pause.statCooldown":"재사용 대기","ui.pause.statArea":"범위","ui.pause.statMove":"이동","ui.pause.statCrit":"치명","ui.pause.statArmor":"방어","ui.result.victoryTitle":"동이 텄다","ui.result.victorySub":"붉은 달이 물러나고 산문의 봉인이 섰다","ui.result.defeatTitle":"혈월에 쓰러짐","ui.result.defeatSub":"거둔 은자는 수련장에 남는다","ui.result.survivalTime":"생존 시간","ui.result.kills":"처치 수","ui.result.silver":"획득 은자","ui.result.levelReached":"도달 레벨","ui.result.damageTableTitle":"무공별 피해","ui.result.damageColSkill":"무공","ui.result.damageColTotal":"총 피해","ui.result.damageColShare":"비중","ui.result.retry":"다시 도전","ui.result.goTraining":"수련장","ui.result.goTitle":"타이틀","ui.result.newUnlockBanner":"새 문파 해금: {names}","ui.result.rankUpBanner":"경지 돌파 · {rank}","ui.result.costumeUnlockBanner":"문파 복장 2번 해금","ui.training.heading":"수련장","ui.training.subheading":"은자로 영구 기량을 쌓으시오","ui.training.refund":"초기화","ui.training.refundConfirm":"전액 돌려받을까요?","ui.training.refundDone":"수련 은자를 전액 돌려받았다","ui.training.invested":"투자 은자","ui.training.buy":"수련","ui.training.needSilver":"은자가 부족하다","ui.training.purchased":"{name} 수련 완료","ui.training.levelProgress":"{cur} / {max}단계","ui.settings.title":"환경 설정","ui.settings.soundSection":"소리","ui.settings.mute":"전체 음소거","ui.settings.sfx":"효과음","ui.settings.bgm":"음악","ui.settings.music":"음악","ui.settings.visualSection":"화면과 손맛","ui.settings.quality":"화질","ui.settings.quality.auto":"자동","ui.settings.quality.low":"낮음","ui.settings.quality.medium":"보통","ui.settings.quality.high":"높음","ui.settings.shake":"화면 흔들림","ui.settings.shake.full":"강함","ui.settings.shake.reduced":"줄임","ui.settings.shake.off":"끔","ui.settings.reduceFlash":"번쩍임 줄이기","ui.settings.vibration":"진동","ui.settings.controlSection":"조작","ui.settings.leftHandMode":"왼손 모드","ui.settings.leftHandDesc":"경공·절초 단추를 왼쪽 아래로 옮긴다","ui.settings.dataSection":"저장 기록","ui.settings.resetSave":"저장 초기화","ui.settings.resetConfirm":"정말 모든 기록을 지울까요?","ui.settings.resetDone":"저장 기록을 초기화했다","ui.settings.recoveredToast":"손상된 저장을 감지해 새 기록으로 안전 복구했다","ui.settings.helpSection":"도움말과 정보","ui.settings.openHelp":"도움말","ui.settings.openCredits":"제작 표시","ui.pwa.installHintPrompt":"홈 화면에 추가하면 전체 화면으로 바로 즐길 수 있다","ui.pwa.installHintManual":"브라우저 메뉴에서 '홈 화면에 추가'하면 앱처럼 바로 열린다","ui.pwa.installNow":"설치","ui.pwa.installedToast":"홈 화면에 추가했다","ui.controls.heading":"조작 표","ui.controls.move":"이동","ui.controls.dash":"경공 회피","ui.controls.dashSub":"빠르게 쓸어넘겨 회피(경공) · PC 마우스 끌기·Space / 모바일 화면 쓸기","ui.controls.ultimate":"절초","ui.controls.cards":"카드 선택","ui.controls.pause":"일시정지","ui.controls.qiChargeLabel":"기 게이지 (기 모으기)","ui.controls.qiChargeDesc":"잠시 멈추거나 적을 베면 기 게이지가 차올라 다음 공격이 강해진다","ui.controls.postDashLabel":"경공 뒤 일격","ui.controls.postDashDesc":"빠르게 쓸어넘겨 경공 회피 직후 첫 타격이 강해진다","ui.controls.openingBar":"이동 WASD·방향키 · 빠르게 쓸기/Space 경공 · 절초 E · 일시정지 Esc/P","ui.swipeGuide.title":"빠르게 쓸어넘겨 회피(경공)","ui.swipeGuide.subKbd":"PC: 마우스로 빠르게 끌기 또는 Space","ui.swipeGuide.subTouch":"모바일: 화면을 빠르게 쓸어 회피","ui.settings.swipeDash":"쓸어넘겨 경공","ui.settings.swipeDashDesc":"화면이나 마우스를 빠르게 쓸어 경공 회피한다","ui.settings.swipeSens":"쓸어넘기기 민감도","ui.settings.swipeSens.low":"낮음","ui.settings.swipeSens.normal":"보통","ui.settings.swipeSens.high":"높음","ui.auth.heading":"들어가기","ui.auth.sub":"기록을 남기고 혈월의 밤으로 들어서시오","ui.auth.googleBtn":"Google 계정으로 로그인","ui.auth.guestBtn":"게스트로 시작","ui.auth.googleSoon":"준비 중입니다","ui.auth.serverLabel":"TEST 서버","ui.auth.testNotice":"시험 운영 중 — 기록이 초기화될 수 있습니다","ui.settings.accountSection":"계정","ui.settings.accountGuest":"게스트","ui.settings.accountLinkSoon":"연결 준비 중 · 기기 저장 사용 중","ui.settings.accountLinkBtn":"Google 연결","ui.tip.dash.kbd":"마우스 쓸기·Space로 빠르게 회피(경공)","ui.tip.dash.touch":"화면을 빠르게 쓸어 회피(경공)","ui.tip.ultimate.kbd":"E 를 눌러 절초","ui.tip.ultimate.touch":"눌러서 절초 발동","ui.charSelect.nextCompanion":"동행 고르기","ui.companion.heading":"동행 고르기","ui.companion.sub":"독행 보상 강화 또는 동행 절기·합격기 선택","ui.companion.noneName":"독행","ui.companion.noneSub":"홀로 가는 길 · 보상과 성장 강화","ui.companion.noneDesc":"혼자 산문을 지키는 대신 은자·경험·절초 충전이 크게 늘어난다.","ui.companion.soloTileTag":"독행 혜택","ui.companion.sharedSkillLabel":"얻는 절기","ui.companion.jointStrikeBadge":"3분마다 합격기","ui.companion.listLabel":"독행 또는 해금된 동행 문파","ui.companion.unlockHint":"다른 장을 지켜 해금한 문파도 동행으로 부를 수 있다","ui.companion.startRun":"출진","ui.companion.alertTag":"동행 합격","ui.companion.alertJoined":"{name} 합류!","ui.result.modeSolo":"독행","ui.result.modeCompanion":"동행","ui.loading.preparing":"산문의 기운을 불러오는 중...","ui.loading.ready":"혈월의 밤이 열린다","ui.stageSelect.finaleBadge":"최종 결전 · 20분 특별전","ui.ending.epilogueTag":"제11장 결말 · 새벽의 종소리","ui.ending.toCredits":"제작 표시 보기","ui.ending.dawnSeal":"혈월의 밤 완결","ui.ending.viewResult":"전투 결과 보기","ui.credits.openSourceTitle":"오픈소스 도구 및 그래픽 파이프라인","ui.credits.fontsTitle":"글꼴 라이선스","ui.credits.engineTitle":"엔진 및 웹 기술","ui.credits.thanksLine":"구파일방의 밤을 끝까지 지켜 주셔서 감사합니다","ui.help.title":"무림 지침서","ui.help.sub":"조작 · 오의 조합표 · 수호 사건 · 제작 표시","ui.help.tabControls":"조작","ui.help.tabEvolutions":"오의 조합","ui.help.tabEvents":"수호 사건","ui.help.tabCredits":"제작 표시","ui.guide.move.pc":"방향키 또는 WASD 로 이동합니다.","ui.guide.move.mobile":"화면 아무 곳이나 눌러 끌면 이동합니다.","ui.guide.autoAttack":"무공은 자동으로 시전됩니다. 이동과 회피에 집중하십시오.","ui.guide.dash":"빠르게 쓸어넘겨 회피(경공)합니다. PC는 마우스로 빠르게 끌기 또는 Space, 모바일은 화면을 빠르게 씁니다.","ui.guide.qiCharge":"전투 중 잠시 멈추거나 적을 베면 기 게이지가 차올라 다음 공격 위력이 높아집니다.","ui.guide.postDash":"경공 회피 직후 이어지는 첫 타격에 강한 일격이 실립니다.","ui.guide.ultimate":"게이지가 가득 차면 E 키 또는 절초 단추로 문파 필살기를 발동합니다.","ui.guide.levelUp":"레벨업 시 무공·심법 3장 중 하나를 고릅니다. 숫자키 1·2·3, R 로 재추첨합니다.","ui.guide.evolution":"무공을 6성까지 올리고 짝 심법을 지니면 오의로 각성합니다.","ui.guide.telegraph":"바닥의 붉은 선은 마두의 위험한 공격 예고입니다. 경공으로 피하십시오.","ui.guide.event.beacon":"봉화대가 무너지지 않게 적을 막아내면 은자와 비급 상자를 얻습니다.","ui.guide.event.ally":"빛나는 원 안에 머물러 다친 사형제를 구출하면 함께 싸워 줍니다.","ui.guide.event.plaque":"현판을 훔쳐 달아나는 도적을 쓰러뜨려 되찾으면 은자가 늘어납니다.","ui.guide.event.ward":"결계석 옆에 머물러 세우면 잠시 무적 보호막이 켜집니다.","ui.nickname.heading":"닉네임 정하기","ui.nickname.sub":"강호 순위와 전투 결과에 표시할 닉네임을 정해 주세요","ui.nickname.label":"닉네임","ui.nickname.placeholder":"2~8자 한글·영문·숫자","ui.nickname.randomBtn":"무작위","ui.nickname.ruleHint":"한글·영문·숫자 2~8자 (공백·특수문자 불가)","ui.nickname.confirmStart":"확인하고 시작","ui.nickname.laterHint":"설정 › 계정에서 언제든 닉네임을 바꿀 수 있습니다","ui.nickname.editLabel":"닉네임 변경","ui.nickname.saveBtn":"변경","ui.nickname.savedDone":'닉네임이 "{name}"(으)로 바뀌었습니다',"ui.nickname.invalidFallback":"올바른 닉네임을 입력해 주세요","ui.nickname.duplicateError":"이미 쓰이고 있는 닉네임입니다","ui.ranking.title":"강호 순위","ui.ranking.scopeLocal":"내 기록","ui.ranking.scopeGlobal":"전체 순위","ui.ranking.tabFastest":"장별 최단 돌파","ui.ranking.tabSurvival":"최고 생존 시간","ui.ranking.tabKills":"최다 처치","ui.ranking.tabSect":"문파별","ui.ranking.globalLockedTitle":"TEST 서버 — 계정 연결 뒤 열립니다","ui.ranking.globalLockedDesc":"지금은 이 기기의 내 기록만 집계됩니다. 계정 연결이 열리면 강호 전체 순위에 도전할 수 있습니다.","ui.ranking.viewMyRecords":"내 기록 보기","ui.ranking.emptyLocal":"아직 남긴 전투 기록이 없습니다. 첫 출정을 마쳐 기록을 세워 보십시오.","ui.ranking.emptyClear":"아직 돌파한 장 기록이 없습니다. 밤을 끝까지 버텨 마두를 꺾어 보십시오.","ui.ranking.startRunBtn":"출정하러 가기","ui.ranking.myPinnedLabel":"내 최고 기록","ui.result.personalBestBanner":"내 최고 기록 갱신!","ui.result.localRankLabel":"내 기록 순위","ui.controls.mute":"전체 음소거","ui.audio.bgmLabel":"배경음악","ui.audio.sfxLabel":"효과음","ui.audio.bgmOnToast":"배경음악 켬","ui.audio.bgmOffToast":"배경음악 끔","ui.audio.sfxOnToast":"효과음 켬","ui.audio.sfxOffToast":"효과음 끔","ui.audio.muteOnToast":"전체 소리 끔 (M)","ui.audio.muteOffToast":"전체 소리 켬 (M)","ui.audio.stateOn":"켬","ui.audio.stateOff":"끔","ui.hud.midBossTag":"소두목 출현","ui.bossIntro.midBossQuote":"앞길을 가로막는 자, 한 걸음도 나아가지 못한다.","ui.hud.nextMidBoss":"다음 소두목 {time}","ui.hud.nextBoss":"다음 보스 {time}","ui.settings.bloodEffect":"피 표현","ui.settings.bloodEffectDesc":"끄면 붉은 피 대신 담백한 먹물 표현으로 바뀝니다","ui.levelup.ownSectBadge":"본문 절기 +50%","ui.levelup.otherSectBadge":"타문 절기","ui.levelup.resonanceLine":"공명: {name}","ui.levelup.chestTitle":"비급 상자","ui.levelup.chestSub":"보물 하나를 골라 무공을 더하십시오","ui.levelup.refreshBtn":"새로고침 남은 횟수 {count}","ui.levelup.orbAvailable":"새로고침 가능","ui.levelup.orbUsed":"사용함","ui.levelup.orbLockedAria":"잠긴 새로고침 칸","ui.levelup.orbLockedHint":"수련장 혜안·업적으로 열 수 있습니다","ui.charSelect.ownSectBonusLine":"본문 절기({skill})는 위력 150% (+50% 추가) · 타문 절기는 위력 100%","ui.codex.sectSkills":"절기","ui.codex.unlockedTag":"해금됨","ui.codex.sectPowerLine":"본문 위력 150% · 타문 위력 100% (합연산)","ui.tip.qiGauge.short":"기 게이지가 가득 차면 다음 공격 위력이 크게 오릅니다","ui.coupon.section":"쿠폰","ui.coupon.placeholder":"쿠폰 번호 입력 (예: GUPA-2026)","ui.coupon.submitBtn":"등록","ui.coupon.ruleHint":"영문 대문자·숫자·하이픈 4~20자 (소문자는 자동 변환)","ui.coupon.rewardTitle":"쿠폰 보상을 받았습니다","ui.coupon.historyTitle":"사용한 쿠폰","ui.coupon.historyEmpty":"아직 사용한 쿠폰이 없습니다","ui.coupon.errFormat":"영문·숫자·하이픈 4~20자로 입력하시오","ui.coupon.errNotFound":"없는 쿠폰입니다","ui.coupon.errAlreadyUsed":"이미 사용한 쿠폰입니다","ui.coupon.errExpired":"기간이 지난 쿠폰입니다","ui.coupon.errRetry":"잠시 후 다시 시도하시오","ui.coupon.errLocked":"입력이 잠겼습니다 ({sec}초 뒤 다시 시도하시오)","ui.auth.signingIn":"구글 계정 연결 중…","ui.auth.errCancelled":"로그인이 취소되었다","ui.auth.errPopupBlocked":"팝업이 막혔다 — 다시 누르시오","ui.auth.errRetry":"잠시 후 다시 시도하시오","ui.auth.privacyLink":"개인정보 처리 안내","ui.auth.privacyTitle":"개인정보 처리 안내","ui.auth.privacySavedTitle":"저장하는 정보","ui.auth.privacySavedBody":"계정 식별값(고유 번호), 직접 정한 닉네임, 게임 진행 기록(수련·해금·전적)만 저장합니다.","ui.auth.privacyNotSavedTitle":"저장하지 않는 정보","ui.auth.privacyNotSavedBody":"구글 이메일 주소와 실명(이름), 전화번호는 저장하지 않습니다.","ui.auth.privacyDeleteTitle":"기록 삭제 요청 방법","ui.auth.privacyDeleteBody":"설정 창의 [저장 초기화]로 기기 기록을 바로 지울 수 있으며, 계정 식별값 삭제는 로그아웃 후 설정 안내 경로로 요청할 수 있습니다.","ui.settings.accountLinkTransfer":"지금까지의 기록과 수련을 구글 계정으로 옮겨 보존합니다","ui.settings.accountLinkGoogleBtn":"구글 계정에 연결","ui.settings.accountLinking":"연결 중…","ui.settings.accountLinkedBadge":"구글 계정 연결됨","ui.settings.accountLinkedDesc":"구글 계정으로 기록이 안전하게 연결되었습니다","ui.settings.signOutBtn":"로그아웃","ui.settings.signedOutToast":"로그아웃되었습니다","meta.rank.rank1":"삼류","meta.rank.rank2":"이류","meta.rank.rank3":"일류","meta.rank.rank4":"절정","meta.rank.rank5":"초절정","meta.rank.rank6":"화경","meta.rank.rank7":"현경"},Ps={"ui.game.tagline":"subtitle","ui.common.back":"menu.back","ui.common.confirm":"menu.confirm","ui.common.cancel":"menu.cancel","ui.common.locked":"menu.locked","ui.common.starSuffix":"levelUp.starUnit","ui.title.training":"menu.training","ui.title.settings":"menu.settings","ui.title.silverOwned":"training.silverOwned","ui.charSelect.heading":"menu.selectCharacter","ui.charSelect.difficulty":"charSelect.difficulty","ui.charSelect.startSkill":"charSelect.startSkill","ui.charSelect.sectSkill":"charSelect.sectSkill","ui.charSelect.ultimate":"charSelect.ultimate","ui.stageSelect.heading":"menu.selectStage","ui.stageSelect.diff.normal":"difficulty.normal","ui.stageSelect.diff.master":"difficulty.master","ui.stageSelect.diff.lethal":"difficulty.lethal","ui.stageSelect.diffDesc.normal":"difficulty.normalDesc","ui.stageSelect.diffDesc.master":"difficulty.masterDesc","ui.stageSelect.diffDesc.lethal":"difficulty.lethalDesc","ui.hud.kills":"kills","ui.hud.silver":"gold","ui.hud.dash":"dash","ui.hud.ultimate":"ultimate","ui.hud.watch.haesi":"nightStart","ui.hud.watch.jasi":"nightMid","ui.hud.watch.chuksi":"nightLate","ui.hud.watch.insi":"nightPreDawn","ui.hud.watch.myosi":"nightDawn","ui.hud.bossTag":"bossBanner","ui.hud.event.beacon":"beaconTitle","ui.hud.event.ally":"allyTitle","ui.hud.event.plaque":"plaqueTitle","ui.hud.event.ward":"wardTitle","ui.hud.evolutionAwaken":"evolveBanner","ui.levelup.badgeNew":"newBadge","ui.levelup.badgeAwaken":"evolveBanner","ui.levelup.reroll":"levelUp.reroll","ui.levelup.banish":"levelUp.banish","ui.result.survivalTime":"result.surviveTime","ui.result.kills":"result.kills","ui.result.silver":"result.silverEarned","ui.result.levelReached":"result.levelReached","ui.result.damageTableTitle":"result.damageBreakdown","ui.result.retry":"restart","ui.result.goTraining":"result.toTraining","ui.result.goTitle":"result.toMenu","ui.training.heading":"training.title","ui.training.buy":"training.upgrade","ui.training.needSilver":"training.notEnoughSilver","ui.settings.title":"settings.title","ui.settings.sfx":"settings.sfx","ui.settings.bgm":"settings.bgm","ui.settings.shake":"settings.screenShake","ui.settings.reduceFlash":"settings.reduceFlash","ui.settings.vibration":"settings.vibration"};function zs(s){return(e,t)=>{const a=Ps[e],r=St(s&&s[e]||s&&a&&s[a]||Ds[e]||e);return t?r.replace(/\{(\w+)\}/g,(o,n)=>{const d=t[n];return d!==void 0?String(d):`{${n}}`}):r}}function Ns(s){return s===0?`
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
  `}function ta(s,e){const t=[`ending.cut${e}`,`story.ending.cut${e}`,`ui.ending.cut${e}`];e===1&&t.push("story.ch11.outro");for(const a of t){const r=s(a);if(r&&r!==a)return r}return e===1?"혈천교주가 쓰러지자 하늘을 덮던 붉은 달이 산산이 흩어지고, 구파일방 열 산문 위로 찬란한 아침 해가 떠올랐다.":e===2?"폐관에 들었던 장문인과 장로들이 문을 열고 나와, 밤새 산문을 지켜 낸 젊은 제자들 앞에 깊이 고개를 숙였다.":"백 년의 봉인은 다시 굳건히 섰다. 강호의 아침 바람 속에 매화 향기가 고요히 퍼져 나간다."}function Si(s){return`
    <div class="u1-credits-block">
      <div class="u1-credits-group-title">${i(s("ui.credits.openSourceTitle"))}</div>
      <div class="u1-credits-item"><strong>pixelfx</strong><span>도트 검기·불꽃·번개 전투 이펙트 시트 생성 (MIT)</span></div>
      <div class="u1-credits-item"><strong>PixelOE</strong><span>외곽선 보존 도트화 변환 파이프라인 (Apache-2.0)</span></div>
      <div class="u1-credits-item"><strong>sprite-gen</strong><span>문파 제자·적·소품 스프라이트 제작 도구</span></div>
      <div class="u1-credits-item"><strong>2dimg2motion</strong><span>원화 기반 걷기·공격 2D 동작 프레임 생성</span></div>
      <div class="u1-credits-item"><strong>sprite-stacking</strong><span>2D 적층 기반 3D 입체 석등·기둥 표현</span></div>
    </div>

    <div class="u1-credits-block">
      <div class="u1-credits-group-title">${i(s("ui.credits.fontsTitle"))}</div>
      <div class="u1-credits-item"><strong>Pretendard Variable</strong><span>본문·HUD·표 글꼴 · SIL Open Font License 1.1</span></div>
      <div class="u1-credits-item"><strong>Yeon Sung (연성)</strong><span>붓글씨 타이틀·마두 이름 · SIL Open Font License 1.1</span></div>
    </div>

    <div class="u1-credits-block">
      <div class="u1-credits-group-title">${i(s("ui.credits.engineTitle"))}</div>
      <div class="u1-credits-item"><strong>Three.js · Vite · TypeScript</strong><span>WebGL2 HD-2D 렌더러 및 빌드 (MIT / Apache-2.0)</span></div>
    </div>
  `}function qs(s,e,t,a=!1){const r=[ta(e,1),ta(e,2),ta(e,3)];let o=0,n=a;function d(){if(!n){const c=o===r.length-1,u=r.map((h,b)=>`<div class="u1-story-prog-seg"><div class="u1-story-prog-fill ${b<o?"done":b===o?"active":""}"></div></div>`).join("");s.innerHTML=`
        <div class="u1-screen u1-story-screen u1-ending-screen">
          <div class="u1-story-stage" data-action="advance">
            <div class="u1-story-kenburns">
              ${Ns(o)}
            </div>
            <div class="u1-story-vignette"></div>
          </div>

          <header class="u1-story-top">
            <div class="u1-story-progress">${u}</div>
            <div class="u1-story-top-row">
              <span class="u1-story-chapter-tag">${i(e("ui.ending.epilogueTag"))}</span>
              <button type="button" class="u1-btn u1-btn-glass u1-story-skip" data-action="skip">
                ${i(e("ui.story.skip"))}
              </button>
            </div>
          </header>

          <footer class="u1-story-band" data-action="advance">
            <div class="u1-story-band-meta">
              <span class="u1-story-step-num">${o+1} / ${r.length}</span>
              <span class="u1-story-tap-hint">${i(e(c?"ui.ending.toCredits":"ui.story.tapToNext"))}</span>
            </div>
            <p class="u1-story-text">${i(r[o])}</p>
            ${c?`<button type="button" class="u1-btn u1-btn-cta" style="width:100%;margin-top:10px" data-action="next">
                     <span>${i(e("ui.ending.toCredits"))}</span>
                   </button>`:""}
          </footer>
        </div>
      `;const p=()=>{o<r.length-1?(o+=1,d()):(n=!0,d())};s.querySelector('[data-action="skip"]')?.addEventListener("click",h=>{h.stopPropagation(),n=!0,d()}),s.querySelector('[data-action="next"]')?.addEventListener("click",h=>{h.stopPropagation(),p()}),s.querySelectorAll('[data-action="advance"]').forEach(h=>{h.addEventListener("click",p)});return}s.innerHTML=`
      <div class="u1-screen u1-modern-bg u1-credits-screen">
        <header class="u1-credits-hero">
          <div class="u1-credits-seal">${i(e("ui.ending.dawnSeal"))}</div>
          <h2 class="u1-credits-title">${i(e("ui.game.titleMain"))}</h2>
          <div class="u1-credits-sub">${i(e("ui.game.titleSub"))}</div>
          <p class="u1-credits-lead">${i(e("ui.credits.thanksLine"))}</p>
        </header>

        <div class="u1-scroll-body">
          ${Si(e)}
        </div>

        <footer class="u1-sticky-bottom u1-credits-foot">
          ${t.onGoResult?`<button type="button" class="u1-btn u1-btn-cta u1-grow" data-action="result">
                   <span>${i(e("ui.ending.viewResult"))}</span>
                 </button>`:""}
          <button type="button" class="u1-btn ${t.onGoResult?"u1-btn-glass":"u1-btn-cta u1-grow"}" data-action="title">
            <span>${i(e("ui.result.goTitle"))}</span>
          </button>
        </footer>
      </div>
    `,s.querySelector('[data-action="result"]')?.addEventListener("click",()=>{t.onGoResult?.()}),s.querySelector('[data-action="title"]')?.addEventListener("click",t.onGoTitle)}d()}const Os={plumSword:{bg1:"#e58aa5",bg2:"#6e2340",kind:"weapon",glyph:'<path d="M5 19L18 6M14 5l5 1-1 5M7 14l3 3"/><circle cx="8" cy="7" r="2.2" fill="#fff" stroke="none"/><circle cx="17.5" cy="15.5" r="1.6" fill="#ffd9e6" stroke="none"/>'},arhatStaff:{bg1:"#e09a42",bg2:"#6b3810",kind:"weapon",glyph:'<path d="M5 19L19 5"/><circle cx="12" cy="12" r="8" stroke-dasharray="10 4"/><circle cx="17.5" cy="6.5" r="2" fill="#fff"/>'},drunkStaff:{bg1:"#7ab356",bg2:"#2d4f1d",kind:"weapon",glyph:'<path d="M4 19L13 5"/><path d="M16 9a2.5 2.5 0 0 1 2 4.2 3.2 3.2 0 1 1-4.2 0A2.5 2.5 0 0 1 16 9Z" fill="rgba(255,255,255,0.22)"/>'},taijiSword:{bg1:"#5982ba",bg2:"#1b2f52",kind:"weapon",glyph:'<circle cx="12" cy="12" r="7.5"/><path d="M12 4.5a3.75 3.75 0 0 1 0 7.5 3.75 3.75 0 0 0 0 7.5"/><circle cx="12" cy="8.2" r="1.2" fill="#fff" stroke="none"/><circle cx="12" cy="15.8" r="1.2" fill="#1b2f52" stroke="#fff"/>'},goldenNeedle:{bg1:"#c59be8",bg2:"#4d2775",kind:"weapon",glyph:'<path d="M4 18L11 11L9 7L20 5"/><path d="M6 20l4-4M14 14l6-6"/><circle cx="19" cy="6" r="1.5" fill="#ffe899" stroke="none"/>'},swordArray:{bg1:"#2fa89c",bg2:"#0f4742",kind:"weapon",glyph:'<ellipse cx="12" cy="18" rx="8" ry="2.8"/><path d="M9 4v13M15 5v12M7 8h4M13 9h4"/>'},azureWindBlade:{bg1:"#4fd1a5",bg2:"#125943",kind:"weapon",glyph:'<path d="M5 15c2-7 10-10 15-7-4 2-6 6-5 11-4-1-8-2-10-4Z" fill="rgba(255,255,255,0.22)"/><path d="M4 9c3-3 8-4 12-3"/>'},sunPiercer:{bg1:"#e8703c",bg2:"#6e230d",kind:"weapon",glyph:'<circle cx="12" cy="12" r="5" fill="rgba(255,255,255,0.18)"/><path d="M3 12h18M17 8l4 4-4 4"/>'},heartBreakerFist:{bg1:"#bd3333",bg2:"#4d0e12",kind:"weapon",glyph:'<path d="M7 13V8a1.5 1.5 0 0 1 3 0v2M10 10V7a1.5 1.5 0 0 1 3 0v3M13 10V8a1.5 1.5 0 0 1 3 0v5c0 4-2.5 6-5.5 6S6 17 6 13Z" fill="rgba(255,255,255,0.2)"/><path d="M17 5l3-1M18 10l3 1"/>'},lightningSlash:{bg1:"#4dbef0",bg2:"#104970",kind:"weapon",glyph:'<path d="M15 3L6 13h5l-2 8 9-10h-5l2-8Z" fill="rgba(255,255,255,0.24)"/>'},fallingPetals:{bg1:"#f082a8",bg2:"#7a1f45",kind:"sect",glyph:'<circle cx="12" cy="7" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="16.8" cy="10.5" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="15" cy="16.2" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="9" cy="16.2" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="7.2" cy="10.5" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="12" cy="12" r="1.8" fill="#fff" stroke="none"/>'},goldenBell:{bg1:"#e6a53e",bg2:"#70410b",kind:"sect",glyph:'<path d="M7 16c0-5 2-9 5-9s5 4 5 9H7Z" fill="rgba(255,255,255,0.24)"/><path d="M5 16h14M10 19h4M12 5v2"/>'},begging:{bg1:"#72b851",bg2:"#274d18",kind:"sect",glyph:'<path d="M7 11c-2 2-2 8 5 8s7-6 5-8l-2-3H9l-2 3Z" fill="rgba(255,255,255,0.22)"/><path d="M9 6l3 2 3-2"/><circle cx="12" cy="14" r="2"/>'},yinYangField:{bg1:"#5b88c9",bg2:"#1a2e52",kind:"sect",glyph:'<ellipse cx="12" cy="14" rx="8.5" ry="5"/><path d="M12 9c2 1.8-2 8.2 0 10M8 5l2 3M16 5l-2 3"/>'},buddhaLight:{bg1:"#c799f0",bg2:"#4f247a",kind:"sect",glyph:'<path d="M12 5c2.5 3 2.5 7 0 10-2.5-3-2.5-7 0-10Z" fill="rgba(255,255,255,0.28)"/><path d="M12 15c3-2 7-2 8 1-3 2-6 2-8 1-2 1-5 1-8-1 1-3 5-3 8-1Z" fill="rgba(255,255,255,0.18)"/>'},arrayEye:{bg1:"#2db5a7",bg2:"#0c4743",kind:"sect",glyph:'<path d="M3 12c2.5-4.2 5.8-6 9-6s6.5 1.8 9 6c-2.5 4.2-5.8 6-9 6s-6.5-1.8-9-6Z"/><circle cx="12" cy="12" r="2.8" fill="#fff"/>'},whirlwind:{bg1:"#44cf9e",bg2:"#10543e",kind:"sect",glyph:'<path d="M4 7h15M6 11h12M8 15h8M10 19h4"/>'},weakpointSight:{bg1:"#e36934",bg2:"#6b200a",kind:"sect",glyph:'<circle cx="12" cy="12" r="7"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle cx="12" cy="12" r="2" fill="#fff" stroke="none"/>'},reverseBlood:{bg1:"#b82828",bg2:"#47090d",kind:"sect",glyph:'<path d="M12 19.5s-7-4.4-7-9.3A4.1 4.1 0 0 1 12 7.5a4.1 4.1 0 0 1 7 2.7c0 4.9-7 9.3-7 9.3Z" fill="rgba(255,255,255,0.22)"/><path d="M8 12h2l1.5-2.5L13 14l1.5-2H16"/>'},cloudDragonStep:{bg1:"#54c2f2",bg2:"#13476b",kind:"sect",glyph:'<path d="M5 17c3 0 4-3 7-3h7l-2 4H6"/><path d="M7 10l4-4 2 2 5-3"/>'},flyingDagger:{bg1:"#6fa6eb",bg2:"#1f3b6e",kind:"weapon",glyph:'<path d="M4 20l5-5M9 15l10-10-4 10-6 0Z" fill="rgba(255,255,255,0.28)"/>'},palmWind:{bg1:"#50b8f0",bg2:"#16446e",kind:"weapon",glyph:'<path d="M6 14v-5M9 13V7M12 13V7M15 14V9"/><path d="M6 14c0 3 2.5 5 5.5 5s5-2 5.5-5"/><path d="M18 8c1.6 2 1.6 6 0 8"/>'},guardAura:{bg1:"#49c79b",bg2:"#124d3b",kind:"weapon",glyph:'<circle cx="12" cy="12" r="8" stroke-dasharray="8 3"/><circle cx="12" cy="12" r="4.5" fill="rgba(255,255,255,0.22)"/>'},swordOrbit:{bg1:"#5ec9f2",bg2:"#16456b",kind:"weapon",glyph:'<circle cx="12" cy="12" r="7" stroke-dasharray="5 3"/><path d="M12 3v5M19 15l-4-2M5 15l4-2"/>'},thunderTalisman:{bg1:"#e6c235",bg2:"#63490b",kind:"weapon",glyph:'<rect x="7" y="4" width="10" height="16" rx="2" fill="rgba(255,255,255,0.16)"/><path d="M13 7l-3 5h3l-2 5"/>'},fireBomb:{bg1:"#f26538",bg2:"#6e1c0a",kind:"weapon",glyph:'<circle cx="11" cy="14" r="5.5" fill="rgba(255,255,255,0.24)"/><path d="M14.5 9.5c1-2.5 3-3.5 4.5-3.5"/><circle cx="19" cy="6" r="1.4" fill="#ffe680" stroke="none"/>'},chainDart:{bg1:"#8598b8",bg2:"#29354d",kind:"weapon",glyph:'<path d="M5 18c3-1 5-3 6-6s3-5 6-6"/><path d="M15 5l5 1-3 4-2-5Z" fill="#fff"/><circle cx="6" cy="18" r="2"/>'},frostPalm:{bg1:"#47ccf0",bg2:"#114a6b",kind:"weapon",glyph:'<path d="M12 4v16M4 12h16M6.5 6.5l11 11M17.5 6.5l-11 11"/><circle cx="12" cy="12" r="2.2" fill="#fff"/>'},poisonMist:{bg1:"#65c445",bg2:"#1f4f14",kind:"weapon",glyph:'<path d="M7 17h10a3.5 3.5 0 0 0 .5-6.9A4.8 4.8 0 0 0 8.2 9 3.6 3.6 0 0 0 7 17Z" fill="rgba(255,255,255,0.22)"/><circle cx="10.5" cy="13" r="1" fill="#fff" stroke="none"/><circle cx="13.5" cy="13" r="1" fill="#fff" stroke="none"/>'},lionRoar:{bg1:"#e8b941",bg2:"#6b450c",kind:"weapon",glyph:'<circle cx="9" cy="12" r="4" fill="rgba(255,255,255,0.24)"/><path d="M15 8.5c2 2 2 5 0 7M18 6c3 3.5 3 8.5 0 12"/>'},fistGale:{bg1:"#f09446",bg2:"#6e320c",kind:"weapon",glyph:'<rect x="4" y="8" width="9" height="8" rx="3" fill="rgba(255,255,255,0.24)"/><path d="M14 9h6M14 12h7M14 15h5"/>'},afterimage:{bg1:"#9b74e8",bg2:"#371d6e",kind:"weapon",glyph:'<circle cx="8" cy="8" r="2.2" opacity="0.55"/><path d="M5 18c0-3 2-5 4-5" opacity="0.55"/><circle cx="14" cy="8" r="2.4" fill="rgba(255,255,255,0.3)"/><path d="M10 19c0-3.5 2.5-5.5 5-5.5s4 2 4 5.5"/>'},innerPower:{bg1:"#d95773",bg2:"#5c172b",kind:"passive",glyph:'<circle cx="12" cy="12" r="4" fill="#fff"/><circle cx="12" cy="12" r="8" stroke-dasharray="4 3"/>'},lightStep:{bg1:"#42c4b4",bg2:"#104a46",kind:"passive",glyph:'<path d="M19 5C12 6 7 11 5 19c5-2 10-5 14-14Z" fill="rgba(255,255,255,0.26)"/><path d="M5 19l8-8"/>'},ironShirt:{bg1:"#7d98bd",bg2:"#24354f",kind:"passive",glyph:'<path d="M12 4l7 3v5c0 4.5-3 7.2-7 8.5C8 19.2 5 16.5 5 12V7l7-3Z" fill="rgba(255,255,255,0.22)"/><path d="M12 7v10"/>'},meditation:{bg1:"#3ec77e",bg2:"#0f4d2e",kind:"passive",glyph:'<circle cx="12" cy="7" r="2.2" fill="#fff"/><path d="M6 18c2-2 4-3 6-3s4 1 6 3M8 14c1-2 2.5-3 4-3s3 1 4 3"/>'},absorb:{bg1:"#8e63e8",bg2:"#33196b",kind:"passive",glyph:'<path d="M12 12m-7 0a7 7 0 1 0 14 0a5 5 0 1 0-10 0a3 3 0 1 0 6 0"/>'},swiftBlade:{bg1:"#4fa8f0",bg2:"#153d6e",kind:"passive",glyph:'<path d="M5 18L17 6M7 10L15 18M4 7h5M15 17h5"/>'},heavyBlade:{bg1:"#de8c3e",bg2:"#63340c",kind:"passive",glyph:'<path d="M12 4v16M5 12h14M8 7l4-3 4 3M8 17l4 3 4-3"/>'},chain:{bg1:"#e6ae3c",bg2:"#63430c",kind:"passive",glyph:'<path d="M4 12h16M13 6l6 6-6 6M9 7l5 5-5 5"/>'},longevity:{bg1:"#38bd80",bg2:"#0e4a31",kind:"passive",glyph:'<path d="M8 5h8M8 19h8M9 5c0 4 3 5 3 7s-3 3-3 7M15 5c0 4-3 5-3 7s3 3 3 7"/>'},fate:{bg1:"#b882f0",bg2:"#461e73",kind:"passive",glyph:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3Z" fill="rgba(255,255,255,0.28)"/>'},plum24:{bg1:"#ff6fa5",bg2:"#7a1743",kind:"evolution",glyph:'<circle cx="12" cy="12" r="7.5" stroke-dasharray="4 2"/><path d="M5 19L19 5M5 5l14 14"/><circle cx="12" cy="12" r="2.8" fill="#fff"/>'},dharma18:{bg1:"#ffc642",bg2:"#7a3f06",kind:"evolution",glyph:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><path d="M6 18L18 6"/>'},drunk8:{bg1:"#ff8a33",bg2:"#6b2508",kind:"evolution",glyph:'<path d="M12 4c3 3 5 6 5 9a5 5 0 0 1-10 0c0-3 2-6 5-9Z" fill="rgba(255,255,255,0.28)"/><circle cx="12" cy="14" r="2.2" fill="#ffe880" stroke="none"/>'},taijiComet:{bg1:"#69a6ff",bg2:"#1a366b",kind:"evolution",glyph:'<circle cx="12" cy="12" r="5"/><path d="M12 7a2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 0 0 5"/><path d="M12 2v3M21 12h-3M12 22v-3M3 12h3M18.5 5.5l-2 2M5.5 18.5l2-2"/>'},thousandNeedles:{bg1:"#d99eff",bg2:"#551e85",kind:"evolution",glyph:'<path d="M12 19L5 6M12 19L9 4M12 19l3-15M12 19l7-13M12 19l8-7M12 19L4 12"/>'},bigDipperArray:{bg1:"#3ae3d2",bg2:"#0b4f4d",kind:"evolution",glyph:'<path d="M4 10l4-2 4 2 3 4 4-1 1 4-4 1-1-4"/><circle cx="4" cy="10" r="1.2" fill="#fff" stroke="none"/><circle cx="8" cy="8" r="1.2" fill="#fff" stroke="none"/><circle cx="12" cy="10" r="1.2" fill="#fff" stroke="none"/><circle cx="15" cy="14" r="1.2" fill="#fff" stroke="none"/><circle cx="19" cy="13" r="1.2" fill="#fff" stroke="none"/><circle cx="20" cy="17" r="1.2" fill="#fff" stroke="none"/>'},greatTyphoon:{bg1:"#42f0be",bg2:"#0d5945",kind:"evolution",glyph:'<path d="M12 4c5 0 8 3 8 7s-4 7-9 7c-4 0-7-2.5-7-6 0-3 2.5-5 6-5 2.5 0 4.5 1.5 4.5 3.5"/>'},nineSunsPierce:{bg1:"#ff7e38",bg2:"#731e08",kind:"evolution",glyph:'<circle cx="12" cy="12" r="4.5" fill="#fff"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>'},sevenInjuriesShatter:{bg1:"#ff3b3b",bg2:"#5e0a0e",kind:"evolution",glyph:'<path d="M12 3l2 5 5-2-2 5 5 2-5 2 2 5-5-2-2 5-2-5-5 2 2-5-5-2 5-2-2-5 5 2 2-5Z" fill="rgba(255,255,255,0.24)"/>'},thunderDragon:{bg1:"#5cd8ff",bg2:"#0e4975",kind:"evolution",glyph:'<path d="M4 16l5-6 3 3 7-8-2 7 3 2-7 6-2-4-7 0Z" fill="rgba(255,255,255,0.26)"/>'},thousandDaggers:{bg1:"#a8ccf5",bg2:"#244573",kind:"evolution",glyph:'<path d="M12 19L5 5M12 19L12 3M12 19l7-14M12 19l9-8M12 19L3 11"/>'},thunderPalm:{bg1:"#4db8ff",bg2:"#113f73",kind:"evolution",glyph:'<circle cx="12" cy="12" r="7.5" fill="rgba(255,255,255,0.16)"/><path d="M13 5l-4 7h4l-2 7 5-8h-4l1-6Z" fill="#fff"/>'},diamondBody:{bg1:"#ffda59",bg2:"#754b08",kind:"evolution",glyph:'<path d="M12 3l8 6-8 12L4 9l8-6Z" fill="rgba(255,255,255,0.28)"/><path d="M4 9h16M12 3v18"/>'},flyingSwordTenK:{bg1:"#54e8ff",bg2:"#114d6e",kind:"evolution",glyph:'<circle cx="12" cy="12" r="5"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.5 3.5M15.5 15.5L19 19"/>'},nineHeavenThunder:{bg1:"#ffe647",bg2:"#6e5008",kind:"evolution",glyph:'<path d="M9 3L5 12h4l-2 9M17 4l-4 8h4l-2 8"/>'},karmaFire:{bg1:"#ff4921",bg2:"#691206",kind:"evolution",glyph:'<path d="M12 3c4 4 7 7 7 11a7 7 0 0 1-14 0c0-4 3-7 7-11Z" fill="rgba(255,255,255,0.22)"/><path d="M12 9c2 2 3 4 3 6a3 3 0 0 1-6 0c0-2 1-4 3-6Z" fill="#fff"/>'},skyNet:{bg1:"#a6c0e8",bg2:"#233859",kind:"evolution",glyph:'<path d="M4 4l16 16M20 4L4 20M12 3v18M3 12h18"/><circle cx="12" cy="12" r="6" fill="none"/>'},glacierPalm:{bg1:"#70eeff",bg2:"#0f4c6e",kind:"evolution",glyph:'<path d="M12 3l3 6 6-1-4 5 3 6-6-2-2 4-2-4-6 2 3-6-4-5 6 1 3-6Z" fill="rgba(255,255,255,0.26)"/>'},miasmaCloud:{bg1:"#4fd936",bg2:"#174f0e",kind:"evolution",glyph:'<circle cx="9" cy="13" r="4.5" fill="rgba(255,255,255,0.24)"/><circle cx="15" cy="12" r="5" fill="rgba(255,255,255,0.24)"/><circle cx="12" cy="8.5" r="4" fill="rgba(255,255,255,0.28)"/><path d="M9 17v3M15 17v2"/>'},heavenDragonRoar:{bg1:"#ffe059",bg2:"#704908",kind:"evolution",glyph:'<circle cx="12" cy="12" r="8.5" stroke-dasharray="5 2"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="2" fill="#fff"/>'},hundredStepFist:{bg1:"#ff8526",bg2:"#6e2806",kind:"evolution",glyph:'<path d="M3 7h15l-3-3M3 12h18l-3-3M3 17h15l-3 3"/>'},splitShadow:{bg1:"#c48cff",bg2:"#421975",kind:"evolution",glyph:'<path d="M12 3v18M4 12h16M6 6l12 12M18 6L6 18"/><circle cx="12" cy="12" r="3" fill="#fff"/>'},petalStorm:{bg1:"#ff6ba8",bg2:"#6b0f37",kind:"ultimate",glyph:'<path d="M4 18c5-2 11-8 16-14"/><circle cx="8" cy="7" r="2.2" fill="#fff" stroke="none"/><circle cx="17" cy="15" r="2.2" fill="#fff" stroke="none"/><circle cx="14" cy="7" r="1.6" fill="#ffd6e8" stroke="none"/><circle cx="7" cy="14" r="1.6" fill="#ffd6e8" stroke="none"/>'},goldenPalm:{bg1:"#ffcc33",bg2:"#6e3a06",kind:"ultimate",glyph:'<path d="M8 12V6M11 11V4.5M14 11V5.5M17 13V8M6 12c0 5 3 8 6.5 8s6-3 6-7.5" fill="rgba(255,255,255,0.28)"/><circle cx="12" cy="15" r="2" fill="#fff" stroke="none"/>'},dragonRoarPalm:{bg1:"#ff962e",bg2:"#5e2908",kind:"ultimate",glyph:'<path d="M4 16c3-6 7-8 12-8l4-3-1 6c-3 4-8 6-15 5Z" fill="rgba(255,255,255,0.28)"/><path d="M6 19h12"/>'},wujiVortex:{bg1:"#8abfff",bg2:"#162d5e",kind:"ultimate",glyph:'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5c4.5 2 4.5 6.5 0 8.5s-4.5 6.5 0 8.5"/><circle cx="12" cy="8" r="1.5" fill="#fff" stroke="none"/><circle cx="12" cy="16" r="1.5" fill="#fff" stroke="none"/>'},buddhaRadiance:{bg1:"#e0b5ff",bg2:"#4d1b78",kind:"ultimate",glyph:'<circle cx="12" cy="12" r="4" fill="#fff"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>'},myriadSwords:{bg1:"#35ebda",bg2:"#094a48",kind:"ultimate",glyph:'<path d="M6 4v12M10 3v15M14 3v15M18 4v12M4 15l8 5 8-5"/>'},windThunderRing:{bg1:"#52f5c4",bg2:"#0c4f3e",kind:"ultimate",glyph:'<circle cx="12" cy="12" r="8"/><path d="M13 6l-4 6h4l-2 6"/>'},settingSunBeam:{bg1:"#ff6e30",bg2:"#6b1606",kind:"ultimate",glyph:'<circle cx="12" cy="8" r="4.5" fill="rgba(255,255,255,0.28)"/><path d="M4 16h16M7 19h10M12 12v8"/>'},bloodFrenzy:{bg1:"#ff2e2e",bg2:"#54060a",kind:"ultimate",glyph:'<path d="M12 3c2 4 6 5 6 10a6 6 0 0 1-12 0c0-3 2-6 3-8 0 2 1.5 3 2.5 2C11.5 5 11.5 4 12 3Z" fill="rgba(255,255,255,0.3)"/>'},eightDragonFlash:{bg1:"#6ee0ff",bg2:"#0d446e",kind:"ultimate",glyph:'<path d="M4 6l8 3-5 4 10 2-6 5 9-1M16 4l4 4"/>'}},Hs={bg1:"#6e8cff",bg2:"#1f2d59",kind:"weapon",glyph:'<path d="M12 4l2.4 5.6L20 12l-5.6 2.4L12 20l-2.4-5.6L4 12l5.6-2.4L12 4Z" fill="rgba(255,255,255,0.26)"/>'};function _s(s,e=24){const t=Os[s]??Hs,a=`sg_${s.replace(/[^a-zA-Z0-9]/g,"")}_${e}`,r=t.kind==="evolution"||t.kind==="ultimate",o=t.kind==="ultimate"?"#ff8578":t.kind==="evolution"?"#ffd978":"rgba(255,255,255,0.28)";return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
  </svg>`}function $e(s,e=24){const t=yi(s),a=t?`<img class="u1-skill-icon-img" data-skill-icon-src="${i(t)}" alt="" decoding="async" />`:"";return`
    <span class="u1-skill-icon-slot" data-skill-icon-id="${i(s)}" style="width:${e}px;height:${e}px">
      <span class="u1-skill-icon-svg">${_s(s,e)}</span>
      ${a}
    </span>
  `}function Fs(s,e){let t=s.querySelector("img.u1-skill-icon-img");t||(t=document.createElement("img"),t.className="u1-skill-icon-img",t.alt="",t.decoding="async",s.appendChild(t)),t.dataset.boundSrc!==e&&(t.dataset.boundSrc=e,t.onload=()=>{t.classList.add("loaded"),s.classList.add("has-real-icon")},t.onerror=()=>{t.remove(),s.classList.remove("has-real-icon")},t.src=e)}function Xe(s){const e=()=>{if(!s.isConnected)return;s.querySelectorAll("[data-skill-icon-id]").forEach(a=>{const r=a.dataset.skillIconId;if(!r)return;const o=yi(r);o&&Fs(a,o)})};e(),Je(e)}const js=[{id:"power",labelKey:"ui.help.toc.power",fallback:"위력 보는 법"},{id:"controls",labelKey:"ui.help.toc.controls",fallback:"조작"},{id:"bosses",labelKey:"ui.help.toc.bosses",fallback:"보스·빈틈"},{id:"training",labelKey:"ui.help.toc.training",fallback:"수련장"},{id:"companion",labelKey:"ui.help.toc.companion",fallback:"독행·동행"},{id:"refresh",labelKey:"ui.help.toc.refresh",fallback:"새로고침"},{id:"version",labelKey:"ui.help.toc.version",fallback:"판본 갱신"},{id:"evolutions",labelKey:"ui.help.tabEvolutions",fallback:"오의 조합"},{id:"events",labelKey:"ui.help.tabEvents",fallback:"수호 사건"},{id:"credits",labelKey:"ui.help.tabCredits",fallback:"제작 표시"}];class Us{el;t;onClose;openState=!1;activeTab="power";lastSave=null;lastData=null;constructor(e,t){this.t=e,this.onClose=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop u1-help-backdrop",this.el.style.zIndex="46",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",a=>{a.target===this.el&&this.onClose()})}isOpenModal(){return this.openState}open(e,t,a="power"){this.openState=!0,this.lastSave=e,this.lastData=t,this.activeTab=a,this.el.style.display="flex",this.render()}close(){this.openState&&(this.openState=!1,this.el.style.display="none",this.el.innerHTML="")}txt(e,t){const a=this.t(e);return a&&a!==e?a:t}renderPowerTab(){return`
      <div class="u1-help-list u1-help-power-list">
        <div class="u1-help-card">
          <div class="u1-help-step-head">
            <span class="u1-help-step-num u1-tabular-num">1</span>
            <strong class="u1-help-card-title">${i(this.txt("ui.help.power.s1Title","위력이란 — 기본 100%"))}</strong>
          </div>
          <p class="u1-help-card-body">${i(this.txt("ui.help.power.s1Body","위력은 무공의 기본 피해에 적용되는 비율입니다. 아무 보너스가 없을 때 모든 무공은 기본 100%로 시전됩니다."))}</p>
        </div>

        <div class="u1-help-card own-highlight">
          <div class="u1-help-step-head">
            <span class="u1-help-step-num u1-tabular-num">2</span>
            <strong class="u1-help-card-title">${i(this.txt("ui.help.power.s2Title","본문 무공 150% (본문 +50%)"))}</strong>
          </div>
          <p class="u1-help-card-body">${i(this.txt("ui.help.power.s2Body","자기 문파의 시작 무공·오의·절초·문파 절기는 모두 본문 +50%가 더해져 위력 150%로 발휘됩니다. 다른 문파 무공과 공용 무공은 100%입니다."))}</p>
          <div class="u1-help-compare-grid" aria-label="본문 150%와 타문 100% 예시">
            <div class="u1-help-ex-card own">
              <div class="u1-help-ex-tag own">화산 본문</div>
              <div class="u1-help-ex-ico">${$e("plumSword",32)}</div>
              <div class="u1-help-ex-name">화산이 든 매화검</div>
              <strong class="u1-help-ex-pct u1-tabular-num">위력 150%</strong>
              <span class="u1-help-ex-sub u1-tabular-num">기본 100% + 본문 50%</span>
            </div>
            <div class="u1-help-ex-card other">
              <div class="u1-help-ex-tag">타문 무공</div>
              <div class="u1-help-ex-ico">${$e("arhatStaff",32)}</div>
              <div class="u1-help-ex-name">화산이 든 나한봉</div>
              <strong class="u1-help-ex-pct u1-tabular-num">위력 100%</strong>
              <span class="u1-help-ex-sub u1-tabular-num">기본 100%</span>
            </div>
          </div>
        </div>

        <div class="u1-help-card">
          <div class="u1-help-step-head">
            <span class="u1-help-step-num u1-tabular-num">3</span>
            <strong class="u1-help-card-title">${i(this.txt("ui.help.power.s3Title","모든 보너스는 더하기로 쌓인다"))}</strong>
          </div>
          <p class="u1-help-card-body">${i(this.txt("ui.help.power.s3Body","수련(+40%), 공명(+10%), 독행, 연계 3타, 파천경, 보스 빈틈은 전부 합연산으로 더해집니다. 따로 곱해지는 것은 치명타와 적 약화뿐입니다."))}</p>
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
            <strong class="u1-help-card-title">${i(this.txt("ui.help.power.s4Title","내 무공 위력 확인하는 곳"))}</strong>
          </div>
          <p class="u1-help-card-body">${i(this.txt("ui.help.power.s4Body","레벨업 3택 카드와 일시정지 창의 지닌 무공 목록에서 합계 위력을 크게, 세부 더하기 내역을 작게 바로 확인할 수 있습니다."))}</p>
        </div>

        <div class="u1-help-card">
          <div class="u1-help-step-head">
            <span class="u1-help-step-num u1-tabular-num">5</span>
            <strong class="u1-help-card-title">${i(this.txt("ui.help.power.s5Title","타문 무공·해금 규칙"))}</strong>
          </div>
          <p class="u1-help-card-body">${i(this.txt("ui.help.power.s5Body","타문 무공은 한 판에 최대 2개까지, 이미 해금한 문파의 무공만 등장합니다. 다른 문파를 해금할수록 조합 폭이 넓어집니다."))}</p>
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
        ${[{key:"WASD · 드래그",title:"이동과 자동 공격",body:`${e("ui.guide.move.pc")} ${e("ui.guide.autoAttack")}`},{key:"빠르게 쓸기 · Space",title:"쓸어넘겨 경공 회피",body:e("ui.guide.dash")},{key:"E · 절초",title:"문파 필살 절초",body:e("ui.guide.ultimate")},{key:"멈춰 서기",title:"운기 · 발경 · 파천경",body:"멈추면 발밑에 기가 모여 운기 상태가 됩니다. 가득 차면 발경으로 분출하고, 계속 서면 문파 고유 파천경이 터집니다. 경공을 쓰면 즉시 분출합니다."},{key:"1 · 2 · 3 / R / M",title:"빠른 단축키",body:"레벨업 1·2·3 선택, R 카드 새로고침, Esc/P 일시정지, M 전체 음소거."}].map(a=>`
              <div class="u1-help-card">
                <div class="u1-help-card-head">
                  <span class="u1-help-kbd">${i(a.key)}</span>
                  <strong class="u1-help-card-title">${i(a.title)}</strong>
                </div>
                <p class="u1-help-card-body">${i(a.body)}</p>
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
            <span class="u1-path-pill u1-tabular-num" style="margin-left:auto">${i(e)}</span>
          </div>
          <p class="u1-help-card-body">새 판이 올라오면 부팅·출진·타이틀 복귀 시 안내 창이 뜨며 [지금 받기]로 바로 최신 판을 받을 수 있습니다. 판 도중에는 끊기지 않고 판이 끝난 뒤 안내합니다.</p>
          <p class="u1-help-card-body">판본을 새로 받아도 수련·해금·전적 같은 기기 저장 기록은 안전하게 보존됩니다. 오프라인 실행 시 기록에는 '판본 미확인' 표시가 붙습니다.</p>
        </div>
      </div>
    `}renderEvolutionsTab(){if(!this.lastData||!this.lastSave)return"";const e=this.lastData.skills,t=new Set(this.lastSave.discoveredEvolutions??[]),a=[];for(const[r,o]of Object.entries(e)){if(o.kind!=="weapon"||!o.evolve?.needs||!o.evolve?.into)continue;const n=e[o.evolve.needs],d=e[o.evolve.into];a.push({wName:o.name,wIcon:o.icon||r,pName:n?.name??o.evolve.needs,pIcon:n?.icon||o.evolve.needs,eName:d?.name??o.evolve.into,eIcon:d?.icon||o.evolve.into,awakened:t.has(o.evolve.into)})}return`
      <div class="u1-help-intro">${i(this.t("ui.guide.evolution"))}</div>
      <div class="u1-evo-chart-list">
        ${a.map(r=>`
              <div class="u1-evo-chart-row ${r.awakened?"awakened":""}">
                <div class="u1-evo-pair-side">
                  ${$e(r.wIcon,24)}
                  <span>${i(r.wName)}</span>
                  <em class="u1-evo-op">+</em>
                  ${$e(r.pIcon,24)}
                  <span>${i(r.pName)}</span>
                </div>
                <div class="u1-evo-result-side">
                  <em class="u1-evo-arrow">→</em>
                  ${$e(r.eIcon,26)}
                  <strong>${i(r.eName)}</strong>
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
                  <strong class="u1-help-card-title">${i(e(a.titleKey))}</strong>
                  <span class="u1-path-pill cleared" style="margin-left:auto">${i(a.reward)}</span>
                </div>
                <p class="u1-help-card-body">${i(e(a.descKey))}</p>
              </div>
            `).join("")}
      </div>
    `}render(){const e=this.t;let t="";switch(this.activeTab){case"power":t=this.renderPowerTab();break;case"controls":t=this.renderControlsTab();break;case"bosses":t=this.renderBossesTab();break;case"training":t=this.renderTrainingTab();break;case"companion":t=this.renderCompanionTab();break;case"refresh":t=this.renderRefreshTab();break;case"version":t=this.renderVersionTab();break;case"evolutions":t=this.renderEvolutionsTab();break;case"events":t=this.renderEventsTab();break;case"credits":t=Si(e);break}const a=js.map(r=>`
        <button
          type="button"
          class="u1-codex-pill u1-help-toc-btn ${this.activeTab===r.id?"active":""}"
          data-help-tab="${r.id}"
          role="tab"
          aria-selected="${this.activeTab===r.id}"
        >${i(this.txt(r.labelKey,r.fallback))}</button>
      `).join("");this.el.innerHTML=`
      <div class="u1-sheet-panel u1-hub-sheet u1-help-sheet">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div style="min-width:0">
            <div class="u1-sheet-title">${i(e("ui.help.title"))}</div>
            <div class="u1-sheet-sub">${i(this.txt("ui.help.tocSub","항목을 눌러 그림과 함께 살펴보시오"))}</div>
          </div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${i(e("ui.common.close"))}">
            ${L("close",18)}
          </button>
        </div>

        <div class="u1-help-toc-bar" role="tablist" aria-label="도움말 목차">${a}</div>

        <div class="u1-sheet-body">${t}</div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${i(e("ui.common.close"))}</span>
          </button>
        </div>
      </div>
    `,Xe(this.el),this.el.querySelectorAll('[data-action="close"]').forEach(r=>{r.addEventListener("click",()=>this.onClose())}),this.el.querySelectorAll("[data-help-tab]").forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.helpTab;o&&o!==this.activeTab&&(this.activeTab=o,this.render())})})}}const Gs=50,Ks=300;let xe={reduceMotion:!1,lowSpec:!1,muted:!1,sfxVolume:.8};function Vs(s){const e=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;xe={...xe,...s,reduceMotion:!!((s.reduceMotion??xe.reduceMotion)||e)}}function jt(){return xe}function da(s){const e=Math.max(0,Math.min(1,s));return 1-Math.pow(1-e,4)}let ft=null,ua=null,Wa=!1,Qa=0,Za=0;function Ea(){if(typeof window>"u")return null;const s=window.AudioContext||window.webkitAudioContext;if(!s)return null;if(!ft)try{ft=new s}catch{return null}return ft.state==="suspended"&&ft.resume().catch(()=>{}),ft}function Ws(){Wa||typeof fetch!="function"||(Wa=!0,fetch("./assets/audio/manifest.json").then(s=>s.ok?s.json():null).then(s=>{const e=s?.sfx?.sfx_ui_confirm;if(!Array.isArray(e)||e.length===0)return null;const t=e.find(a=>a.endsWith(".mp3"))??e[0];return t?fetch(`./assets/audio/sfx/${t}`):null}).then(s=>s&&s.ok?s.arrayBuffer():null).then(s=>{if(!s)return null;const e=Ea();return e?e.decodeAudioData(s):null}).then(s=>{s&&(ua=s)}).catch(()=>{}))}function Qs(s=performance.now()){if(xe.muted||xe.sfxVolume<=.01||s-Qa<Gs)return;Qa=s;const e=Ea();if(!(!e||e.state!=="running"))try{const t=e.currentTime,a=e.createOscillator(),r=e.createGain();a.type="triangle",a.frequency.setValueAtTime(340,t),a.frequency.exponentialRampToValueAtTime(220,t+.022);const o=Math.min(.06,.045*xe.sfxVolume);r.gain.setValueAtTime(o,t),r.gain.exponentialRampToValueAtTime(8e-4,t+.026),a.connect(r),r.connect(e.destination),a.start(t),a.stop(t+.028)}catch{}}function Zs(s=performance.now()){if(xe.muted||xe.sfxVolume<=.01||s-Za<65)return;Za=s,Ws();const e=Ea();if(!(!e||e.state!=="running"))try{const t=Math.min(.2,.16*xe.sfxVolume);if(ua){const n=e.createBufferSource(),d=e.createGain();n.buffer=ua,d.gain.setValueAtTime(t,e.currentTime),n.connect(d),d.connect(e.destination),n.start(e.currentTime);return}const a=e.currentTime,r=e.createOscillator(),o=e.createGain();r.type="sine",r.frequency.setValueAtTime(660,a),r.frequency.exponentialRampToValueAtTime(310,a+.055),o.gain.setValueAtTime(t,a),o.gain.exponentialRampToValueAtTime(8e-4,a+.068),r.connect(o),o.connect(e.destination),r.start(a),r.stop(a+.072)}catch{}}let Ys=1;const Se=new Map,Ot=new Map;let Ze=null;function Xs(){Ze!==null||Se.size===0||(Ze=window.requestAnimationFrame($i))}function Ht(){Se.size===0&&Ze!==null&&(window.cancelAnimationFrame(Ze),Ze=null)}function $i(s){Ze=null;const e=[];for(const t of Se.values()){const a=s-t.startTime-t.delayMs;if(a<0)continue;const r=t.durationMs<=0?1:Math.min(1,a/t.durationMs);try{t.onStep(r,s)}catch{}r>=1&&e.push(t)}for(const t of e){Se.delete(t.id);try{t.onFinish(!1)}catch{}}Se.size>0&&(Ze=window.requestAnimationFrame($i))}function $t(s){const e=Ys++,t={id:e,scope:s.scope,startTime:performance.now(),durationMs:Math.max(0,s.durationMs),delayMs:Math.max(0,s.delayMs??0),onStep:s.onStep,onFinish:s.onFinish??(()=>{})};return Se.set(e,t),Xs(),{cancel:()=>{Se.delete(e),Ht()},finishNow:()=>{if(Se.has(e)){Se.delete(e);try{t.onStep(1,performance.now()),t.onFinish(!0)}catch{}Ht()}}}}function Mt(s,e){let t=Ot.get(s);return t||(t=new Set,Ot.set(s,t)),t.add(e),()=>{t?.delete(e)}}function Mi(s){for(const e of Se.values())if(e.scope===s)return!0;return!1}function pa(s){const e=[];for(const r of Se.values())r.scope===s&&e.push(r);const t=Ot.get(s),a=e.length>0||!!(t&&t.size>0);for(const r of e){Se.delete(r.id);try{r.onStep(1,performance.now()),r.onFinish(!0)}catch{}}if(t){const r=Array.from(t);t.clear();for(const o of r)try{o()}catch{}}return Ht(),a}function ie(s){for(const[e,t]of Se.entries())t.scope===s&&Se.delete(e);Ot.delete(s),Ht()}function Js(s){xe.reduceMotion||!s.isConnected||(s.classList.remove("u1-num-pop"),s.offsetWidth,s.classList.add("u1-num-pop"))}function ge(s){const e=s.el;e.classList.add("u1-tabular-num");const t=Number.isFinite(s.from)?s.from:0,a=Number.isFinite(s.to)?s.to:0,r=s.format??(b=>Math.round(b).toLocaleString("ko-KR")),o=s.scope??"global",n=s.popOnFinish!==!1,d=s.sound??"tickAndConfirm",c=xe.reduceMotion,u=c?Ks:Math.max(120,s.durationMs??950),p=c?0:Math.max(0,s.delayMs??0);if(t===a)return e.textContent=r(a),s.onUpdate?.(a,1),s.onComplete?.(),{cancel:()=>{},finishNow:()=>{}};e.textContent=r(t);let h=e.textContent;return $t({scope:o,durationMs:u,delayMs:p,onStep:(b,f)=>{if(!e.isConnected)return;const x=da(b),y=b>=1?a:t+(a-t)*x,k=r(y);k!==h&&(h=k,e.textContent=k,b<1&&(d==="tickOnly"||d==="tickAndConfirm")&&Qs(f)),s.onUpdate?.(y,b)},onFinish:b=>{e.isConnected&&(e.textContent=r(a),n&&!b&&Js(e)),!b&&(d==="confirmOnly"||d==="tickAndConfirm")&&Zs(),s.onComplete?.()}})}function en(s){const{el:e,baseTo:t,finalTo:a,badgeEl:r,format:o}=s,n=s.scope??"result",d=xe.reduceMotion;if(a<=t)return r&&r.classList.add("shown"),ge({el:e,from:0,to:a,durationMs:s.baseDurationMs??900,delayMs:s.delayMs??0,format:o,scope:n,sound:"tickAndConfirm",onComplete:s.onComplete});let c=null,u=!1,p=!1;const h=()=>{p||(p=!0,f.cancel(),c?.cancel(),e.isConnected&&(e.textContent=o(a)),r&&r.isConnected&&r.classList.add("shown"),s.onComplete?.())},b=Mt(n,h),f=ge({el:e,from:0,to:t,durationMs:d?160:s.baseDurationMs??780,delayMs:s.delayMs??0,format:o,scope:n,popOnFinish:!1,sound:"tickOnly",onComplete:()=>{u||p||(s.onBaseReach?.(),r&&r.isConnected&&(r.classList.add("shown"),d||(r.classList.remove("u1-bonus-pop"),r.offsetWidth,r.classList.add("u1-bonus-pop"))),c=ge({el:e,from:t,to:a,durationMs:d?140:s.bonusDurationMs??500,delayMs:d?0:140,format:o,scope:n,popOnFinish:!0,sound:"tickAndConfirm",onComplete:()=>{p||(p=!0,b(),s.onComplete?.())}}))}});return{cancel:()=>{u=!0,b(),f.cancel(),c?.cancel()},finishNow:h}}function tn(s,e,t=9,a="result"){if(xe.reduceMotion||xe.lowSpec||!e||!s.isConnected)return;const r=s.getBoundingClientRect(),o=e.getBoundingClientRect();if(r.width<=0||o.width<=0)return;const n=document.createElement("div");n.className="u1-fx-layer",n.setAttribute("aria-hidden","true"),s.appendChild(n);const d=o.left-r.left+o.width*.52,c=o.top-r.top+o.height*.48,u=r.width*.5,p=Math.min(r.height*.28,Math.max(80,c-120));for(let b=0;b<t;b+=1){const f=document.createElement("span");f.className="u1-coin-particle";const x=(Math.random()-.5)*140,y=(Math.random()-.5)*44,k=u+x,S=p+y,T=d-k,C=c-S,E=b*58;f.style.left=`${k.toFixed(1)}px`,f.style.top=`${S.toFixed(1)}px`,f.style.setProperty("--coin-dx",`${T.toFixed(1)}px`),f.style.setProperty("--coin-dy",`${C.toFixed(1)}px`),f.style.animationDelay=`${E}ms`,n.appendChild(f)}const h=()=>{n.remove()};Mt(a,h),$t({scope:a,durationMs:1150+t*58,onStep:()=>{},onFinish:h})}function an(s,e=18,t="result"){if(xe.reduceMotion||xe.lowSpec||!s.isConnected)return;const a=document.createElement("div");a.className="u1-fx-layer",a.setAttribute("aria-hidden","true"),s.appendChild(a);const r=["#f5c66c","#ffe8a3","#e58aa5","#fff4e0","#e04742"];for(let n=0;n<e;n+=1){const d=document.createElement("span");d.className="u1-confetti-piece";const c=6+n/Math.max(1,e-1)*88+(Math.random()-.5)*6,u=(Math.random()-.5)*70,p=Math.round((Math.random()-.5)*540),h=Math.round(Math.random()*480),b=1600+Math.round(Math.random()*700);d.style.left=`${Math.max(2,Math.min(98,c)).toFixed(1)}%`,d.style.background=r[n%r.length],d.style.setProperty("--cf-x",`${u.toFixed(1)}px`),d.style.setProperty("--cf-rot",`${p}deg`),d.style.animationDelay=`${h}ms`,d.style.animationDuration=`${b}ms`,a.appendChild(d)}const o=()=>{a.remove()};Mt(t,o),$t({scope:t,durationMs:2600,onStep:()=>{},onFinish:o})}const ga=20.5,Ya=2*Math.PI*ga,ha=35,bt=2*Math.PI*ha,fa=9.5,Xa=2*Math.PI*fa,Rt=4,Ja=3,sn=10,Ve=64,nn={noDash:"경공 금지",no_dash:"경공 금지",threeWeapons:"무공 3칸 제한",three_weapons:"무공 3칸 제한",glassCannon:"배수의 진",glass_cannon:"배수의 진",eliteSwarm:"정예 강습",elite_hunt:"정예 강습",ironNight:"혈월 폭주",blood_moon_surge:"혈월 폭주",no_ult:"절초 봉인"};function ei(){try{const s=new URLSearchParams(window.location.search).get("rule");return s?s.trim():null}catch{return null}}function on(s){const e=zi.find(t=>t.id===s);return e?e.title:nn[s]??s}class rn{el;t;callbacks;nightEdgeEl;lowHpEdgeEl;xpFillEl;lvTagEl;moonIconEl;clockDigitsEl;nextBossCountdownEl;milestoneEls;dailyRuleBadgeEl;killsValEl;silverValEl;comboWrapEl;comboNumEl;weaponRowEl;passiveRowEl;feetHpEl;feetHpFillEl;feetShieldEl;perfEl;bossBannerEl;bossNameEl;bossPhaseEl;bossHpNumEl;bossFillEl;eventBannerEl;eventIcoEl;eventRingEl;eventTitleEl;eventTimeEl;eventFillEl;eventDirWrapEl;eventDirArrowEl;eventDirDistEl;edgeIndicators=[];dashBtnEl;dashRingEl;dashCdEl;dashChargeEl;ultBtnEl;ultRingEl;ultSubEl;openingCtrlBarEl;swipeGuideEl;companionAlertEl;openingCtrlTimer=null;swipeGuideTimer=null;companionAlertTimer=null;lastWeaponSig="";lastPassiveSig="";lastIsDawn=!1;lastEventType="";lastBossIdShown="";bossVisible=!1;eventVisible=!1;perfVisible=!1;lastKills=0;lastSilver=0;lastKillAtSec=-99;killRingTimes=new Float64Array(Ve);killRingDeltas=new Int32Array(Ve);killRingHead=0;killRingCount=0;maxCombo=0;lastHp=null;damageTaken=0;activeDailyRuleId=null;activeDailyRuleTitle="";gameData=null;cachedStageId="";cachedSchedule=[];setGameData(e){this.gameData=e,this.cachedStageId="",this.cachedSchedule=[]}constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-hud",this.buildDom()}setDailyRule(e){this.activeDailyRuleId=e?.id??null,this.activeDailyRuleTitle=e?.title??"",this.activeDailyRuleTitle?(this.dailyRuleBadgeEl.textContent=this.t("ui.hud.dailyRuleBadge",{title:this.activeDailyRuleTitle}),this.dailyRuleBadgeEl.style.display="inline-flex"):(this.dailyRuleBadgeEl.style.display="none",this.dailyRuleBadgeEl.textContent="")}hasTopBanner(){return this.bossVisible||this.eventVisible}hasPerfChip(){return this.perfVisible}getRunTelemetry(){return{maxCombo:this.maxCombo,damageTaken:Math.round(this.damageTaken)}}resetRunTracking(){this.lastBossIdShown="",this.lastWeaponSig="",this.lastPassiveSig="",this.bossVisible=!1,this.eventVisible=!1,this.perfVisible=!1,this.lastKills=0,this.lastSilver=0,ie("hud-silver"),this.lastKillAtSec=-99,this.killRingHead=0,this.killRingCount=0,this.maxCombo=0,this.lastHp=null,this.damageTaken=0,this.bossBannerEl.style.display="none",this.eventBannerEl.style.display="none",this.comboWrapEl.style.display="none",this.feetHpEl?.classList.remove("low-hp-pulse"),this.ultBtnEl.classList.remove("first-ready-pulse"),this.hideOpeningControlBar(),this.hideSwipeDashGuide(),this.hideCompanionAlert();for(const e of this.edgeIndicators)e.root.style.display="none"}setFirstUltHighlight(e){this.ultBtnEl.classList.toggle("first-ready-pulse",e)}showOpeningControlBar(e=3e3){this.openingCtrlTimer!==null&&(window.clearTimeout(this.openingCtrlTimer),this.openingCtrlTimer=null),this.openingCtrlBarEl.textContent=this.t("ui.controls.openingBar"),this.openingCtrlBarEl.classList.remove("fading"),this.openingCtrlBarEl.style.display="inline-flex",this.openingCtrlTimer=window.setTimeout(()=>{this.openingCtrlBarEl.classList.add("fading"),this.openingCtrlTimer=window.setTimeout(()=>{this.openingCtrlBarEl.style.display="none",this.openingCtrlBarEl.classList.remove("fading"),this.openingCtrlTimer=null},260)},Math.max(400,e-260))}hideOpeningControlBar(){this.openingCtrlTimer!==null&&(window.clearTimeout(this.openingCtrlTimer),this.openingCtrlTimer=null),this.openingCtrlBarEl&&(this.openingCtrlBarEl.style.display="none",this.openingCtrlBarEl.classList.remove("fading"))}showSwipeDashGuide(e,t=3e3){this.swipeGuideTimer!==null&&(window.clearTimeout(this.swipeGuideTimer),this.swipeGuideTimer=null);const a=this.t("ui.swipeGuide.title"),r=e?this.t("ui.swipeGuide.subKbd"):this.t("ui.swipeGuide.subTouch");this.swipeGuideEl.innerHTML=`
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
        <div class="u1-swipe-guide-title">${i(a)}</div>
        <div class="u1-swipe-guide-sub">${i(r)}</div>
      </div>
    `,this.swipeGuideEl.classList.remove("fading"),this.swipeGuideEl.style.display="flex",this.swipeGuideTimer=window.setTimeout(()=>{this.swipeGuideEl.classList.add("fading"),this.swipeGuideTimer=window.setTimeout(()=>{this.swipeGuideEl.style.display="none",this.swipeGuideEl.classList.remove("fading"),this.swipeGuideEl.innerHTML="",this.swipeGuideTimer=null},260)},Math.max(500,t-260))}hideSwipeDashGuide(){this.swipeGuideTimer!==null&&(window.clearTimeout(this.swipeGuideTimer),this.swipeGuideTimer=null),this.swipeGuideEl&&(this.swipeGuideEl.style.display="none",this.swipeGuideEl.classList.remove("fading"),this.swipeGuideEl.innerHTML="")}showCompanionAlert(e,t,a,r,o,n,d=3400){this.companionAlertTimer!==null&&(window.clearTimeout(this.companionAlertTimer),this.companionAlertTimer=null);const c=me(e,r,o,"avatar",a);this.companionAlertEl.style.setProperty("--ally-color",r),this.companionAlertEl.innerHTML=`
      <div class="u1-comp-alert-avatar">${c}</div>
      <div class="u1-comp-alert-copy">
        <div class="u1-comp-alert-tag">${i(this.t("ui.companion.alertTag"))}</div>
        <div class="u1-comp-alert-name">${i(t)} ${i(a)}</div>
        <div class="u1-comp-alert-skill">${i(n)}</div>
      </div>
    `,Ce(this.companionAlertEl),this.companionAlertEl.classList.remove("leaving"),this.companionAlertEl.style.display="flex",this.companionAlertTimer=window.setTimeout(()=>{this.companionAlertEl.classList.add("leaving"),this.companionAlertTimer=window.setTimeout(()=>{this.companionAlertEl.style.display="none",this.companionAlertEl.classList.remove("leaving"),this.companionAlertEl.innerHTML="",this.companionAlertTimer=null},240)},Math.max(800,d-240))}hideCompanionAlert(){this.companionAlertTimer!==null&&(window.clearTimeout(this.companionAlertTimer),this.companionAlertTimer=null),this.companionAlertEl&&(this.companionAlertEl.style.display="none",this.companionAlertEl.classList.remove("leaving"),this.companionAlertEl.innerHTML="")}buildDom(){const e=this.t,t=Array.from({length:Rt},(r,o)=>`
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
            <button type="button" class="u1-hud-pause-btn" data-action="pause" aria-label="${i(e("ui.hud.pause"))}">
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
            <div class="u1-float-stat" title="${i(e("ui.hud.kills"))}">
              ${L("skull",14)}
              <span data-ref="kills">0</span>
            </div>
            <div class="u1-float-stat silver" title="${i(e("ui.hud.silver"))}">
              ${L("silver",14)}
              <span data-ref="silver">0</span>
            </div>
            <div class="u1-combo-pill" data-ref="comboWrap" style="display:none" aria-live="polite">
              <strong data-ref="comboNum">0</strong>
              <span>${i(e("ui.hud.comboUnit"))}</span>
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
              <circle class="u1-event-ring-bg" cx="12" cy="12" r="${fa}"/>
              <circle class="u1-event-ring-fg" data-ref="eventRing" cx="12" cy="12" r="${fa}"
                stroke-dasharray="${Xa.toFixed(1)}" stroke-dashoffset="0"/>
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
          <div class="u1-skill-row" data-ref="weapons" aria-label="${i(e("ui.hud.weaponsLabel"))}"></div>
          <div class="u1-skill-row" data-ref="passives" aria-label="${i(e("ui.hud.passivesLabel"))}"></div>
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
          <button type="button" class="u1-glass-orb-btn u1-dash-btn u1-dash-compact" data-action="dash" aria-label="${i(e("ui.hud.dash"))}">
            <svg class="u1-ring-svg" viewBox="0 0 48 48" aria-hidden="true">
              <circle class="u1-ring-track" cx="24" cy="24" r="${ga}"/>
              <circle class="u1-ring-progress" data-ref="dashRing" cx="24" cy="24" r="${ga}"
                stroke-dasharray="${Ya.toFixed(1)}" stroke-dashoffset="0"/>
            </svg>
            <div class="u1-orb-inner">
              ${L("dash",16)}
              <span class="u1-orb-label u1-dash-compact-label">${i(e("ui.hud.dash"))}</span>
            </div>
            <div class="u1-orb-cd-mask" data-ref="dashCd" style="display:none"></div>
            <span class="u1-charge-pip" data-ref="dashCharge" style="display:none">1</span>
            <kbd class="u1-key-cap u1-orb-keycap dash-compact" aria-hidden="true">Space</kbd>
          </button>

          <button type="button" class="u1-glass-orb-btn u1-ult-btn" data-action="ultimate" aria-label="${i(e("ui.hud.ultimate"))}">
            <svg class="u1-ring-svg" viewBox="0 0 78 78" aria-hidden="true">
              <circle class="u1-ring-track" cx="39" cy="39" r="${ha}"/>
              <circle class="u1-ring-progress" data-ref="ultRing" cx="39" cy="39" r="${ha}"
                stroke-dasharray="${bt.toFixed(1)}" stroke-dashoffset="${bt.toFixed(1)}"/>
            </svg>
            <div class="u1-orb-inner">
              ${L("ultimate",24)}
              <span class="u1-orb-label">${i(e("ui.hud.ultimate"))}</span>
              <span class="u1-orb-sub" data-ref="ultSub">0%</span>
            </div>
            <kbd class="u1-key-cap u1-orb-keycap ult" aria-hidden="true">E</kbd>
          </button>
        </div>
      </div>
    `,this.nightEdgeEl=this.el.querySelector('[data-ref="nightEdge"]'),this.lowHpEdgeEl=this.el.querySelector('[data-ref="lowHpEdge"]'),this.xpFillEl=this.el.querySelector('[data-ref="xpFill"]'),this.lvTagEl=this.el.querySelector('[data-ref="lvTag"]'),this.moonIconEl=this.el.querySelector('[data-ref="moonIcon"]'),this.clockDigitsEl=this.el.querySelector('[data-ref="clockDigits"]'),this.nextBossCountdownEl=this.el.querySelector('[data-ref="nextBossCountdown"]'),this.milestoneEls=this.el.querySelectorAll(".u1-clock-milestone"),this.dailyRuleBadgeEl=this.el.querySelector('[data-ref="dailyRuleBadge"]'),this.killsValEl=this.el.querySelector('[data-ref="kills"]'),this.silverValEl=this.el.querySelector('[data-ref="silver"]'),this.comboWrapEl=this.el.querySelector('[data-ref="comboWrap"]'),this.comboNumEl=this.el.querySelector('[data-ref="comboNum"]'),this.weaponRowEl=this.el.querySelector('[data-ref="weapons"]'),this.passiveRowEl=this.el.querySelector('[data-ref="passives"]'),this.feetHpEl=this.el.querySelector(".u1-feet-hp"),this.feetHpFillEl=this.el.querySelector('[data-ref="feetHpFill"]'),this.feetShieldEl=this.el.querySelector('[data-ref="feetShield"]'),this.perfEl=this.el.querySelector('[data-ref="perf"]'),this.bossBannerEl=this.el.querySelector('[data-ref="bossBanner"]'),this.bossNameEl=this.el.querySelector('[data-ref="bossName"]'),this.bossPhaseEl=this.el.querySelector('[data-ref="bossPhase"]'),this.bossHpNumEl=this.el.querySelector('[data-ref="bossHpNum"]'),this.bossFillEl=this.el.querySelector('[data-ref="bossFill"]'),this.eventBannerEl=this.el.querySelector('[data-ref="eventBanner"]'),this.eventIcoEl=this.el.querySelector('[data-ref="eventIco"]'),this.eventRingEl=this.el.querySelector('[data-ref="eventRing"]'),this.eventTitleEl=this.el.querySelector('[data-ref="eventTitle"]'),this.eventTimeEl=this.el.querySelector('[data-ref="eventTime"]'),this.eventFillEl=this.el.querySelector('[data-ref="eventFill"]'),this.eventDirWrapEl=this.el.querySelector('[data-ref="eventDirWrap"]'),this.eventDirArrowEl=this.el.querySelector('[data-ref="eventDirArrow"]'),this.eventDirDistEl=this.el.querySelector('[data-ref="eventDirDist"]'),this.edgeIndicators=Array.from(this.el.querySelectorAll("[data-edge-idx]")).map(r=>({root:r,arrow:r.querySelector("[data-edge-arrow]"),ico:r.querySelector("[data-edge-ico]"),dist:r.querySelector("[data-edge-dist]"),lastKind:"elite"})),this.dashBtnEl=this.el.querySelector('[data-action="dash"]'),this.dashRingEl=this.el.querySelector('[data-ref="dashRing"]'),this.dashCdEl=this.el.querySelector('[data-ref="dashCd"]'),this.dashChargeEl=this.el.querySelector('[data-ref="dashCharge"]'),this.ultBtnEl=this.el.querySelector('[data-action="ultimate"]'),this.ultRingEl=this.el.querySelector('[data-ref="ultRing"]'),this.ultSubEl=this.el.querySelector('[data-ref="ultSub"]'),this.openingCtrlBarEl=this.el.querySelector('[data-ref="openingCtrlBar"]'),this.swipeGuideEl=this.el.querySelector('[data-ref="swipeGuide"]'),this.companionAlertEl=this.el.querySelector('[data-ref="companionAlert"]'),this.el.querySelector('[data-action="pause"]').addEventListener("click",()=>this.callbacks.onPause()),this.dashBtnEl.addEventListener("click",()=>this.callbacks.onDash()),this.ultBtnEl.addEventListener("click",()=>this.callbacks.onUltimate())}setLeftHandMode(e){this.el.classList.toggle("left-hand",e)}update(e){const t=Math.max(1,e.stageDurationSec||600),a=Math.max(0,Math.min(1,e.elapsedSec/t));e.stageId&&e.stageId!==this.cachedStageId&&(this.cachedStageId=e.stageId,this.cachedSchedule=Ma(e.stageId,this.gameData?.stages,this.gameData?.enemies),this.milestoneEls.forEach((f,x)=>{const y=this.cachedSchedule[x];y&&(f.dataset.ms=Math.min(.99,y.atSec/t).toFixed(2),f.title=`${he(y.atSec)} ${y.name}`)}));const r=Math.max(0,Math.min(100,e.xp/Math.max(1,e.xpToNext)*100));if(this.xpFillEl.style.width=`${r.toFixed(1)}%`,this.lvTagEl.textContent=`${this.t("ui.common.levelPrefix")} ${Math.max(1,Math.floor(e.level))}`,this.clockDigitsEl.textContent=he(e.elapsedSec),this.nextBossCountdownEl){const x=!!(e.boss&&e.boss.hp>0)?null:this.cachedSchedule.find(y=>y.atSec>e.elapsedSec+.5);if(x){const y=Math.max(0,Math.ceil(x.atSec-e.elapsedSec)),k=x.kind==="midboss"?this.t("ui.hud.nextMidBoss",{time:he(y)}):this.t("ui.hud.nextBoss",{time:he(y)});this.nextBossCountdownEl.textContent!==k&&(this.nextBossCountdownEl.textContent=k),this.nextBossCountdownEl.classList.toggle("soon",y<=15),this.nextBossCountdownEl.style.display="inline-flex"}else this.nextBossCountdownEl.style.display="none"}const o=a>=.92;o!==this.lastIsDawn&&(this.lastIsDawn=o,this.moonIconEl.innerHTML=L(o?"sun":"moon",18)),a<.45?(this.moonIconEl.style.color="#ef5a52",this.nightEdgeEl.style.boxShadow="inset 0 0 42px rgba(176, 36, 44, 0.20)"):a<.85?(this.moonIconEl.style.color="#f29563",this.nightEdgeEl.style.boxShadow="inset 0 0 42px rgba(188, 86, 54, 0.14)"):(this.moonIconEl.style.color="#ffd479",this.nightEdgeEl.style.boxShadow="inset 0 0 54px rgba(250, 198, 108, 0.26)"),this.milestoneEls.forEach(f=>{const x=Number(f.dataset.ms??1);f.classList.toggle("passed",a>=x)}),this.killsValEl.textContent=H(e.kills);const n=Math.max(0,Math.round(e.silver));if(n!==this.lastSilver){const f=this.lastSilver;this.lastSilver=n,n-f>=15?(ie("hud-silver"),ge({el:this.silverValEl,from:f,to:n,durationMs:380,format:x=>H(Math.round(x)),scope:"hud-silver",popOnFinish:!0,sound:"none"})):(ie("hud-silver"),this.silverValEl.textContent=H(n))}const d=e.dailyRuleId||this.activeDailyRuleId||ei();e.dailyRuleTitle&&e.dailyRuleTitle!==this.activeDailyRuleTitle?this.setDailyRule({id:d??"custom",title:e.dailyRuleTitle}):d&&!this.activeDailyRuleTitle&&this.setDailyRule({id:d,title:on(d)}),this.updateComboAndTelemetry(e);const c=Math.max(1,e.maxHp),p=Math.max(0,Math.min(c,e.hp))/c*100,h=Math.min(100,Math.max(0,e.shield)/c*100);if(this.feetHpFillEl.style.width=`${p.toFixed(1)}%`,this.feetHpFillEl.classList.toggle("healthy",p>45),h>0){const f=Math.max(0,Math.min(p,100-h));this.feetShieldEl.style.display="block",this.feetShieldEl.style.left=`${f.toFixed(1)}%`,this.feetShieldEl.style.width=`${h.toFixed(1)}%`}else this.feetShieldEl.style.display="none";const b=p>0&&p<30;this.lowHpEdgeEl.classList.toggle("active",b),this.feetHpEl.classList.toggle("low-hp-pulse",b),this.updateWeaponRow(e.weapons),this.updatePassiveRow(e.passives),this.updateBossInPlace(e.boss),this.updateEventInPlace(e.defenseEvent),this.updateOffscreenIndicatorsInPlace(e),this.updateActionButtons(e),e.perf?(this.perfVisible=!0,this.perfEl.style.display="block",this.perfEl.textContent=`FPS ${Math.round(e.perf.fps)} · 적 ${e.perf.enemies} · 투사체 ${e.perf.projectiles} · 구슬 ${e.perf.orbs}`):(this.perfVisible=!1,this.perfEl.style.display="none")}updateComboAndTelemetry(e){this.lastHp!==null&&e.hp<this.lastHp&&(this.damageTaken+=this.lastHp-e.hp),this.lastHp=e.hp;let t=0;if(typeof e.killStreak=="number")t=Math.max(0,Math.floor(e.killStreak));else{const r=e.elapsedSec;if(e.kills<this.lastKills)this.lastKills=e.kills,this.killRingHead=0,this.killRingCount=0,this.lastKillAtSec=-99;else if(e.kills>this.lastKills){const o=e.kills-this.lastKills,n=r-this.lastKillAtSec;if(this.lastKills=e.kills,this.lastKillAtSec=r,!(n>5&&o>80)){const d=(this.killRingHead+this.killRingCount)%Ve;this.killRingCount<Ve?(this.killRingTimes[d]=r,this.killRingDeltas[d]=o,this.killRingCount+=1):(this.killRingTimes[this.killRingHead]=r,this.killRingDeltas[this.killRingHead]=o,this.killRingHead=(this.killRingHead+1)%Ve)}}for(;this.killRingCount>0&&r-this.killRingTimes[this.killRingHead]>Ja;)this.killRingHead=(this.killRingHead+1)%Ve,this.killRingCount-=1;if(r-this.lastKillAtSec<=Ja)for(let o=0;o<this.killRingCount;o+=1)t+=this.killRingDeltas[(this.killRingHead+o)%Ve]}t>this.maxCombo&&(this.maxCombo=t),t>=sn&&(t<e.kills||e.elapsedSec<=4)?(this.comboWrapEl.style.display="inline-flex",this.comboNumEl.textContent=H(t),this.comboWrapEl.classList.toggle("hot",t>=20&&t<45),this.comboWrapEl.classList.toggle("blazing",t>=45)):this.comboWrapEl.style.display="none"}updateWeaponRow(e){const t=e.map(a=>`${a.id}:${a.level}:${a.evolved?1:0}`).join("|");t!==this.lastWeaponSig&&(this.lastWeaponSig=t,this.weaponRowEl.innerHTML=e.slice(0,6).map(a=>{const r=a.evolved?'<span class="u1-mini-dot evolved"></span>':Array.from({length:Math.min(6,a.level)},()=>'<span class="u1-mini-dot"></span>').join("");return`
          <div class="u1-mini-orb" title="${i(a.name||a.id||"")}">
            <div class="u1-mini-circle ${a.evolved?"evolved":""}">${$e(a.icon||a.id,24)}</div>
            <div class="u1-mini-dots">${r}</div>
          </div>
        `}).join(""),Xe(this.weaponRowEl))}updatePassiveRow(e){const t=e.map(a=>`${a.id}:${a.level}`).join("|");t!==this.lastPassiveSig&&(this.lastPassiveSig=t,this.passiveRowEl.innerHTML=e.slice(0,6).map(a=>{const r=Array.from({length:Math.min(5,a.level)},()=>'<span class="u1-mini-dot"></span>').join("");return`
          <div class="u1-mini-orb" title="${i(a.name||a.id||"")}">
            <div class="u1-mini-circle passive">${$e(a.icon||a.id,24)}</div>
            <div class="u1-mini-dots">${r}</div>
          </div>
        `}).join(""),Xe(this.passiveRowEl))}updateBossInPlace(e){if(!e){this.bossVisible&&(this.bossVisible=!1,this.bossBannerEl.style.display="none");return}this.bossVisible||(this.bossVisible=!0,this.bossBannerEl.style.display="block"),e.id!==this.lastBossIdShown&&(this.lastBossIdShown=e.id,this.callbacks.onBossAppear?.(e));const t=Math.max(0,Math.min(100,e.hp/Math.max(1,e.maxHp)*100)),a=e.phase===3,r=e.phase===2||!a&&t<=50;this.bossNameEl.textContent=e.name,this.bossPhaseEl.textContent=a?"3단계":r?this.t("ui.hud.bossPhase2Tag"):this.t("ui.hud.bossPhase1Tag"),this.bossPhaseEl.classList.toggle("phase2",r||a),this.bossFillEl.classList.toggle("phase2",r||a),this.bossHpNumEl.textContent=`${H(e.hp)} / ${H(e.maxHp)}`,this.bossFillEl.style.width=`${t.toFixed(1)}%`}updateEventInPlace(e){if(!e){this.eventVisible&&(this.eventVisible=!1,this.eventBannerEl.style.display="none");return}this.eventVisible||(this.eventVisible=!0,this.eventBannerEl.style.display="flex");const t=e.type==="beacon"||e.type==="ally"||e.type==="plaque"||e.type==="ward"?e.type:"beacon";t!==this.lastEventType&&(this.lastEventType=t,this.eventIcoEl.innerHTML=L(t,11));const a=e.title||this.t(`ui.hud.event.${e.type}`),r=Math.max(0,Math.min(100,e.progress*100)),o=Math.max(0,Math.min(1,e.remainingSec/Math.max(1,e.durationSec||30)));this.eventRingEl.style.strokeDashoffset=(Xa*(1-o)).toFixed(1);let n=`${Math.max(0,Math.ceil(e.remainingSec))}${this.t("ui.common.secUnit")}`;e.status==="success"&&(n=this.t("ui.hud.eventSuccess")),e.status==="failed"&&(n=this.t("ui.hud.eventFailed")),this.eventTitleEl.textContent=a,this.eventTimeEl.textContent=n,this.eventFillEl.style.width=`${r.toFixed(1)}%`,this.eventDirWrapEl.style.display="none",this.eventDirArrowEl.style.transform="",this.eventDirDistEl.textContent=""}updateOffscreenIndicatorsInPlace(e){const t=[];if(Array.isArray(e.offscreenIndicators)){for(const r of e.offscreenIndicators)if(t.push(r),t.length>=Rt)break}const a=e.defenseEvent;a&&a.status!=="success"&&a.status!=="failed"&&typeof a.dirX=="number"&&typeof a.dirY=="number"&&(a.distanceMeters===void 0||a.distanceMeters>=2)&&t.length<Rt&&!t.some(r=>r.kind==="event")&&t.push({id:`event_${a.type}`,kind:"event",eventType:a.type,dirX:a.dirX,dirY:a.dirY,distanceMeters:a.distanceMeters});for(let r=0;r<Rt;r+=1){const o=this.edgeIndicators[r],n=t[r];if(!n){o.root.style.display="none";continue}const d=Math.hypot(n.dirX,n.dirY)||1,c=n.dirX/d,u=n.dirY/d,p=Math.max(7,Math.min(93,50+c*44)),h=Math.max(19,Math.min(81,50+u*34)),b=Math.atan2(u,c)*180/Math.PI+90;o.root.style.display="flex",o.root.style.left=`${p.toFixed(1)}%`,o.root.style.top=`${h.toFixed(1)}%`,o.root.className=`u1-edge-ind kind-${n.kind}`,o.arrow.style.transform=`rotate(${b.toFixed(0)}deg)`,o.dist.textContent=typeof n.distanceMeters=="number"?`${Math.round(n.distanceMeters)}m`:"";const f=n.kind==="chest"?"chest":n.kind==="event"?n.eventType==="ally"||n.eventType==="plaque"||n.eventType==="ward"?n.eventType:"beacon":"skull";o.lastKind!==`${n.kind}:${f}`&&(o.lastKind=`${n.kind}:${f}`,o.ico.innerHTML=L(f,12))}}updateActionButtons(e){const t=this.activeDailyRuleId||e.dailyRuleId||ei(),a=t==="noDash"||t==="no_dash"||e.dash.maxCharges<=0,r=!a&&e.dash.charges>0,o=Math.max(0,e.dash.cooldownRemaining),n=Math.max(.1,e.dash.cooldownMax||4),d=a?0:r?1:Math.max(0,Math.min(1,1-o/n));this.dashRingEl.style.strokeDashoffset=(Ya*(1-d)).toFixed(1),this.dashBtnEl.disabled=a||!r&&o>0,this.dashBtnEl.classList.toggle("daily-locked",a),a?(this.dashCdEl.style.display="flex",this.dashCdEl.textContent=this.t("ui.hud.dashLocked")):!r&&o>0?(this.dashCdEl.style.display="flex",this.dashCdEl.textContent=o.toFixed(1)):this.dashCdEl.style.display="none",!a&&e.dash.maxCharges>1?(this.dashChargeEl.style.display="flex",this.dashChargeEl.textContent=String(e.dash.charges)):this.dashChargeEl.style.display="none";const c=Math.max(0,Math.min(100,e.ultimate.gauge)),u=!!e.ultimate.ready,p=Math.max(0,e.ultimate.cooldownRemaining??0),h=Math.max(1,e.ultimate.cooldownMax??25),b=!u&&(p>0||c>=99);if(p>0&&!u){const f=Math.max(0,Math.min(1,1-p/h));this.ultRingEl.style.strokeDashoffset=(bt*(1-f)).toFixed(1),this.ultSubEl.textContent=`${Math.ceil(p)}${this.t("ui.common.secUnit")}`}else b?(this.ultRingEl.style.strokeDashoffset=(bt*.04).toFixed(1),this.ultSubEl.textContent=this.t("ui.hud.ultimateCooldown")):(this.ultRingEl.style.strokeDashoffset=(bt*(1-c/100)).toFixed(1),this.ultSubEl.textContent=u?this.t("ui.hud.ultimateReady"):`${Math.floor(c)}%`);this.ultBtnEl.disabled=!u,this.ultBtnEl.classList.toggle("ready",u),this.ultBtnEl.classList.toggle("on-cooldown",b)}}function ln(s,e,t,a){if(a)return a;const r=e[s];if(r?.owner)return r.owner;if(r?.sect)return r.sect;const o=t&&Object.keys(t).length>0?t:X;for(const[n,d]of Object.entries(o))if(d.startSkill===s||d.sectSkill===s||d.ultimate===s||e[d.startSkill]?.evolve?.into===s)return n;for(const[n,d]of Object.entries(X))if(d.startSkill===s||d.sectSkill===s||d.ultimate===s)return n;return""}function La(s,e,t,a,r,o){const n=ln(s,t,a,r),d=!!n,c=typeof o=="boolean"?o:!!(n&&e&&n===e),u=t[s];let p=50;typeof u?.ownSectBonus=="number"&&Number.isFinite(u.ownSectBonus)?p=u.ownSectBonus<=4?Math.round(u.ownSectBonus*100):Math.round(u.ownSectBonus):typeof u?.ownSectMult=="number"&&Number.isFinite(u.ownSectMult)&&u.ownSectMult>1&&(p=Math.round((u.ownSectMult-1)*100));const h=n&&a?.[n]||n&&X[n]||null;return{isOwnSect:c,isSectOwned:d,ownerId:n,ownerSectName:h?.sect??n,ownerColor:h?.color??"#f5c66c",basePowerPct:c?100+p:100,ownBonusPct:c?p:0}}function aa(s,e,t){const a=La(e,s,t.skills,t.characters);return{totalPct:a.basePowerPct,bonusPct:a.ownBonusPct}}class cn{el;t;callbacks;currentOffer=null;characterId="huashan";sectColor="#e58aa5";equippedWeapons=[];equippedPassives=[];skillsData={};banishMode=!1;choosing=!1;rerolling=!1;flipEntrancePending=!1;lockedOrbNotice="";lastSignature="";maxObservedRerolls=1;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-lu-backdrop",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true")}isOpen(){return this.currentOffer!==null}triggerRerollWithFlip(){if(!this.currentOffer||this.choosing||this.rerolling||this.currentOffer.rerollsLeft<=0)return!1;if(jt().reduceMotion)return this.lockedOrbNotice="",this.lastSignature="",this.callbacks.onReroll();this.rerolling=!0,this.lockedOrbNotice="";const t=this.el.querySelectorAll(".u1-lu-vcard");return t.forEach(a=>{a.classList.remove("flip-in"),a.classList.add("flip-out")}),window.setTimeout(()=>{this.rerolling=!1,this.flipEntrancePending=!0,this.lastSignature="",this.callbacks.onReroll()||(this.flipEntrancePending=!1,t.forEach(r=>r.classList.remove("flip-out")))},175),!0}update(e,t,a,r,o,n){if(t&&(this.characterId=t),a&&(this.sectColor=a),r&&(this.equippedWeapons=r),o&&(this.equippedPassives=o),n&&(this.skillsData=n),!e){this.currentOffer!==null&&(ie("levelup"),this.currentOffer=null,this.banishMode=!1,this.choosing=!1,this.rerolling=!1,this.flipEntrancePending=!1,this.lockedOrbNotice="",this.lastSignature="",this.el.style.display="none",this.el.innerHTML="");return}const d=`${this.equippedWeapons.map(p=>`${p.id}${p.evolved?"E":""}`).join(",")}|${this.equippedPassives.map(p=>p.id).join(",")}`,c=`${e.offerId}:${e.newLevel}:${e.queuedCount}:${e.rerollsLeft}:${e.rerollsMax??""}:${e.otherSectOwned??""}:${e.banishesLeft}:${e.choices.map(p=>`${p.id}:${p.nextLevel}:${p.resonanceName??""}`).join(",")}:${this.banishMode?1:0}:${d}`;if(c===this.lastSignature)return;this.currentOffer?.offerId!==e.offerId?(this.banishMode=!1,this.choosing=!1,this.rerolling=!1,this.lockedOrbNotice="",this.maxObservedRerolls=Math.max(1,e.rerollsMax??Math.max(1,e.rerollsLeft))):e.rerollsMax&&e.rerollsMax>this.maxObservedRerolls?this.maxObservedRerolls=e.rerollsMax:e.rerollsLeft>this.maxObservedRerolls&&(this.maxObservedRerolls=e.rerollsLeft),this.currentOffer=e,this.lastSignature=c,this.el.style.display="flex",this.renderOffer(e),this.flipEntrancePending=!1}resolveSectSkillMeta(e){const t=La(e.skillId,this.characterId,this.skillsData,void 0,e.sectOwnerId,e.isOwnSectSkill),a=e.kind==="sect"||this.skillsData[e.skillId]?.kind==="sect";if(!t.isSectOwned&&!a||!t.ownerId)return null;const r=typeof e.basePowerPct=="number"?Math.round(e.basePowerPct):t.basePowerPct;return{ownerId:t.ownerId,sectName:t.ownerSectName,sectColor:t.ownerColor||this.sectColor,isOwnSect:t.isOwnSect,basePowerPct:r}}renderPowerBreakdownHtml(e,t,a){if(!(!!t||!!(e.powerBreakdown&&e.powerBreakdown.length>0)||typeof e.powerTotalPct=="number"||e.kind==="weapon"||e.kind==="evolution"))return"";const o=[];if(e.powerBreakdown&&e.powerBreakdown.length>0)for(const u of e.powerBreakdown)Number.isFinite(u.pct)&&u.pct!==0&&o.push({label:u.label,pct:Math.round(u.pct)});else{const u=t?t.basePowerPct:Math.round(e.basePowerPct??100);o.push({label:t?.isOwnSect?"본문":"기본",pct:u}),typeof e.trainingBonusPct=="number"&&e.trainingBonusPct>0&&o.push({label:"수련",pct:Math.round(e.trainingBonusPct)}),typeof e.resonanceBonusPct=="number"&&e.resonanceBonusPct>0?o.push({label:"공명",pct:Math.round(e.resonanceBonusPct)}):a&&o.push({label:"공명",pct:10})}const n=o.reduce((u,p)=>u+p.pct,0),d=typeof e.powerTotalPct=="number"?Math.round(e.powerTotalPct):n,c=o.length>1?`<span class="u1-lu-pwr-detail">${o.map((u,p)=>p===0?`${i(u.label)} ${u.pct}%`:`+ ${i(u.label)} ${u.pct}%`).join(" ")}</span>`:"";return`
      <div class="u1-lu-power-box ${t?.isOwnSect?"own":""}">
        <div class="u1-lu-pwr-head">
          <strong class="u1-lu-pwr-total u1-tabular-num">위력 ${d}%</strong>
          <span class="u1-pwr-qbtn mini" role="button" tabindex="0" data-action="open-power-help" aria-label="위력 보는 법">?</span>
        </div>
        ${c}
      </div>
    `}resolveResonanceLabel(e){if(e.resonanceName&&e.resonanceName.trim())return e.resonanceName.trim();const t=this.skillsData[e.skillId];if(!t)return null;const a=new Set([...this.equippedWeapons.map(o=>o.id),...this.equippedPassives.map(o=>o.id)]),r=Array.isArray(t.resonances)?t.resonances:t.resonance&&typeof t.resonance=="object"?[t.resonance]:[];for(const o of r){const n=typeof o.with=="string"?o.with:typeof o.requires=="string"?o.requires:"",d=typeof o.name=="string"?o.name:"";if(d&&(!n||a.has(n)||n===this.characterId))return d}return null}buildPartnerLookup(){const e=new Map,t=new Set(this.equippedPassives.map(r=>r.id)),a=[];for(const r of this.equippedWeapons){if(r.evolved)continue;const o=this.skillsData[r.id],n=o?.evolve?.needs;if(!n)continue;const d=o.evolve?.into?this.skillsData[o.evolve.into]:void 0;if(e.has(n)||e.set(n,{weaponId:r.id,weaponName:r.name||o.name||r.id,evoName:d?.name}),!t.has(n)){const c=this.skillsData[n];a.push({passiveId:n,passiveName:c?.name??n,weaponName:r.name||o.name||r.id})}}return{byPassiveId:e,missingPartners:a}}resolvePassivePartnerMatch(e,t){if(e.kind!=="passive")return null;const a=t.get(e.skillId);if(a)return a;if(e.evolvesWeaponName)return{weaponId:e.evolvesWeaponId??"",weaponName:e.evolvesWeaponName,evoName:e.evolveResultName};const r=this.skillsData[e.skillId];if(Array.isArray(r?.evolvesWith))for(const n of r.evolvesWith){if(typeof n!="string")continue;if(this.equippedWeapons.some(c=>c.id===n&&!c.evolved)){const c=this.skillsData[n],u=c?.evolve?.into?this.skillsData[c.evolve.into]:void 0;return{weaponId:n,weaponName:c?.name??n,evoName:u?.name}}}const o=typeof r?.evolvesWeapon=="string"&&r.evolvesWeapon||typeof r?.evolveWeapon=="string"&&r.evolveWeapon||typeof r?.evolvePartner=="string"&&r.evolvePartner||"";if(o&&this.equippedWeapons.some(d=>d.id===o&&!d.evolved)){const d=this.skillsData[o],c=d?.evolve?.into?this.skillsData[d.evolve.into]:void 0;return{weaponId:o,weaponName:d?.name??o,evoName:c?.name}}return null}renderRerollOrbsHtml(e){const t=this.t,a=Math.max(3,e.rerollCap??3),r=Math.min(a,Math.max(1,e.rerollsMax??this.maxObservedRerolls)),o=Math.max(0,Math.min(r,e.rerollsLeft)),n=[];for(let d=0;d<a;d+=1)d<o?n.push(`<span class="u1-reroll-orb filled" title="${i(t("ui.levelup.orbAvailable"))}" aria-label="${i(t("ui.levelup.orbAvailable"))}"></span>`):d<r?n.push(`<span class="u1-reroll-orb used" title="${i(t("ui.levelup.orbUsed"))}" aria-label="${i(t("ui.levelup.orbUsed"))}"></span>`):n.push(`<button type="button" class="u1-reroll-orb locked" data-action="locked-orb" title="${i(t("ui.levelup.orbLockedHint"))}" aria-label="${i(t("ui.levelup.orbLockedAria"))}">${L("lock",10)}</button>`);return`<div class="u1-reroll-orb-row" aria-label="새로고침 구슬">${n.join("")}</div>`}renderOffer(e){const t=this.t,{byPassiveId:a,missingPartners:r}=this.buildPartnerLookup(),o=this.equippedPassives.length,n=o>=4&&o<6&&r.length>0,d=e.queuedCount>0?`<span class="u1-lu-queue-pill">${i(t("ui.levelup.queueMore",{count:e.queuedCount}))}</span>`:"",c=n?`<div class="u1-lu-slot-warn" role="alert">
           ${i(t("ui.levelup.passiveSlotWarn",{used:o,missing:r.slice(0,2).map(k=>`${k.passiveName}(${k.weaponName})`).join(", ")}))}
         </div>`:"",u=e.choices.map((k,S)=>this.renderCard(k,S,e,a,o,n)).join(""),p=X[this.characterId]??X.huashan,h=me(this.characterId,this.sectColor||p.color,p.secondaryColor,"avatar",p.name),b=e.isChest?t("ui.levelup.chestTitle"):t("ui.levelup.title"),f=e.isChest?t("ui.levelup.chestSub"):t("ui.levelup.subtitle",{level:e.newLevel}),x=this.lockedOrbNotice?`<div class="u1-reroll-locked-toast" role="status" aria-live="polite">${i(this.lockedOrbNotice)}</div>`:"";this.el.innerHTML=`
      <div class="u1-lu-header">
        <div class="u1-lu-title-row">
          <div class="u1-lu-avatar-wrap">${h}</div>
          <div style="text-align:left">
            <div style="display:flex;align-items:center;gap:8px">
              <div class="u1-lu-title">${i(b)}</div>
              ${d}
            </div>
            <div class="u1-lu-sub u1-tabular-num" data-ref="luSub">${i(f)}</div>
          </div>
        </div>
      </div>

      ${c}
      ${this.banishMode?`<div class="u1-lu-banish-banner">${i(t("ui.levelup.banishActiveHint"))}</div>`:""}

      <div class="u1-lu-cards-row ${e.choices.length>=4?"count-4":""}">
        ${u}
      </div>

      <div class="u1-lu-refresh-bar">
        ${this.renderRerollOrbsHtml(e)}
        <div class="u1-lu-utility-row">
          <button type="button" class="u1-btn u1-btn-glass u1-btn-pill u1-lu-refresh-btn ${e.rerollsLeft<=0?"depleted":""}" data-action="reroll" ${e.rerollsLeft<=0?"disabled":""}>
            ${L("reroll",15)}
            <span>${i(t("ui.levelup.refreshBtn",{count:e.rerollsLeft}))}</span>
            <kbd class="u1-key-cap u1-btn-keycap" aria-hidden="true">R</kbd>
          </button>
          <button type="button" class="u1-btn ${this.banishMode?"u1-btn-danger":"u1-btn-glass"} u1-btn-pill" data-action="toggle-banish" ${e.banishesLeft<=0?"disabled":""}>
            ${L("banish",15)}
            <span>${i(t("ui.levelup.banish"))} ${e.banishesLeft}</span>
          </button>
        </div>
        ${x}
      </div>
    `,Ce(this.el),Xe(this.el);const y=this.el.querySelector('[data-ref="luSub"]');!e.isChest&&y&&e.newLevel>1&&(ie("levelup"),ge({el:y,from:Math.max(1,e.newLevel-1),to:e.newLevel,durationMs:360,format:k=>t("ui.levelup.subtitle",{level:Math.max(1,Math.round(k))}),scope:"levelup",popOnFinish:!0,sound:"none"})),this.bindEvents()}renderCard(e,t,a,r,o,n){const d=this.t,c=a.choices.length,u=this.resolvePassivePartnerMatch(e,r),p=u!==null,h=this.resolveSectSkillMeta(e),b=this.resolveResonanceLabel(e);let f="grade-upgrade",x=d("ui.levelup.badgeUpgrade");e.isEvolutionAwaken?(f="grade-evolve",x=d("ui.levelup.badgeAwaken")):p?(f="grade-evolve",x=d("ui.levelup.evoPartnerBadge")):e.canEvolve?(f="grade-evolve",x=d("ui.levelup.badgeEvolve")):h?(f=h.isOwnSect?"grade-own-sect":"grade-other-sect",x=h.isOwnSect?d("ui.levelup.ownSectBadge"):d("ui.levelup.otherSectBadge")):e.kind==="sect"?(f="grade-sect",x=d("ui.levelup.badgeSect")):e.isNew&&(f="grade-new",x=e.kind==="passive"?d("ui.levelup.badgeNewPassive"):d("ui.levelup.badgeNew"));const y=["u1-lu-vcard",f];p&&y.push("is-evo-pair"),h&&y.push(h.isOwnSect?"is-own-sect":"is-other-sect"),this.flipEntrancePending&&y.push("flip-in"),this.banishMode&&e.canBanish!==!1&&y.push("banish-mode");let k="";if(e.maxLevel>0){const R=[];for(let P=1;P<=e.maxLevel;P+=1)P<e.nextLevel?R.push('<span class="u1-lu-sdot filled"></span>'):P===e.nextLevel?R.push('<span class="u1-lu-sdot next"></span>'):R.push('<span class="u1-lu-sdot"></span>');k=`<div class="u1-lu-star-dots" aria-label="${e.nextLevel}${i(d("ui.common.starSuffix"))}">${R.join("")}</div>`}const S=(c-1)/2,T=Math.round((S-t)*110),C=this.flipEntrancePending?t*25:t*55;let E="",$=`animation-delay:${C}ms;--absorb-x:${T}px`;if(h){const R=Math.max(0,a.otherSectOwned??0),P=Math.max(1,a.otherSectMax??2),G=h.isOwnSect?"":`<span class="u1-lu-other-slots u1-tabular-num">${R}/${P}</span>`;$+=`;--card-sect-color:${i(h.sectColor)};--card-sect-glow:${et(h.sectColor,.32)}`,E=`
        <div class="u1-lu-sect-band ${h.isOwnSect?"own":"other"}">
          <kbd class="u1-key-cap u1-lu-keycap-inline" aria-hidden="true">${t+1}</kbd>
          <span class="u1-lu-sect-crest" aria-hidden="true"></span>
          <span class="u1-lu-sect-owner">${i(h.sectName)}</span>
          ${G}
        </div>
      `}else E=`
        <div class="u1-lu-sect-band spacer">
          <kbd class="u1-key-cap u1-lu-keycap-inline" aria-hidden="true">${t+1}</kbd>
          <span class="u1-lu-sect-spacer-label">${i(e.kind==="passive"?d("ui.codex.passives"):d("ui.codex.weapons"))}</span>
        </div>
      `;let v="";if(b)v=`<div class="u1-lu-resonance-line">${i(d("ui.levelup.resonanceLine",{name:b}))}</div>`;else if(u){const R=u.evoName?d("ui.levelup.evoPartnerLine",{weapon:u.weaponName,evo:u.evoName}):d("ui.levelup.evoPartnerLineSimple",{weapon:u.weaponName});v=`<div class="u1-lu-partner evo-pair-ribbon">${i(R)}</div>`}else e.canEvolve&&e.evolvePartnerName?v=`<div class="u1-lu-partner">${i(e.evolvePartnerName.split("→")[0]?.trim()||e.evolvePartnerName)}</div>`:e.kind==="passive"&&e.isNew&&o===5&&n&&(v=`<div class="u1-lu-partner last-slot-warn">${i(d("ui.levelup.lastPassiveSlot"))}</div>`);const w=this.renderPowerBreakdownHtml(e,h,b);return`
      <button
        type="button"
        class="${y.join(" ")}"
        style="${$}"
        data-choice-id="${i(e.id)}"
        data-idx="${t}"
      >
        ${E}
        <span class="u1-lu-grade-tag">${i(this.banishMode&&e.canBanish!==!1?d("ui.levelup.banishCardBtn"):x)}</span>
        <div class="u1-lu-orb">${$e(e.icon,44)}</div>
        <div class="u1-lu-name">${i(e.name)}</div>
        <div class="u1-lu-dots-slot">${k}</div>
        <div class="u1-lu-power-slot">${w}</div>
        <div class="u1-lu-desc">${i(St(e.deltaText))}</div>
        <div class="u1-lu-foot-slot">${v}</div>
      </button>
    `}bindEvents(){const e=this.el.querySelectorAll("[data-choice-id]");e.forEach(t=>{t.addEventListener("click",()=>{if(this.choosing||this.rerolling)return;const a=t.dataset.choiceId;if(a){if(this.banishMode){this.callbacks.onBanish(a)&&(this.banishMode=!1,this.lastSignature="");return}this.choosing=!0,e.forEach(r=>{r===t?r.classList.add("absorbing"):r.classList.add("dimmed")}),window.setTimeout(()=>{this.choosing=!1,this.callbacks.onChoose(a)},200)}})}),this.el.querySelectorAll('[data-action="open-power-help"]').forEach(t=>{t.addEventListener("click",a=>{a.preventDefault(),a.stopPropagation(),this.callbacks.onOpenPowerHelp?.()})}),this.el.querySelector('[data-action="reroll"]')?.addEventListener("click",()=>{this.triggerRerollWithFlip()}),this.el.querySelectorAll('[data-action="locked-orb"]').forEach(t=>{t.addEventListener("click",()=>{const a=this.t("ui.levelup.orbLockedHint");this.lockedOrbNotice=a;const r=this.el.querySelector(".u1-lu-refresh-bar");if(r){let o=r.querySelector(".u1-reroll-locked-toast");o||(o=document.createElement("div"),o.className="u1-reroll-locked-toast",o.setAttribute("role","status"),r.appendChild(o)),o.textContent=a}})}),this.el.querySelector('[data-action="toggle-banish"]')?.addEventListener("click",()=>{this.choosing||this.rerolling||!this.currentOffer||this.currentOffer.banishesLeft<=0||(this.banishMode=!this.banishMode,this.lastSignature="",this.renderOffer(this.currentOffer))})}}const dn=`
  <svg class="u1-google-g-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
    <path fill="#34A853" d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"/>
    <path fill="#FBBC05" d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"/>
    <path fill="#EA4335" d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
  </svg>
`;function un(){try{const s=new URLSearchParams(window.location.search);return s.get("login")==="1"||s.get("login")==="true"||s.get("login")==="nickname"}catch{return!1}}function pn(){try{return new URLSearchParams(window.location.search).get("login")==="nickname"}catch{return!1}}function gn(){try{const s=new URLSearchParams(window.location.search);if(s.get("login")==="1"||s.get("login")==="true"||s.get("login")==="nickname")return!1;const e=["char","stage","bot","t","god","rule","perf","stacktest","screen","splash","ranking"];for(const t of e)if(s.has(t))return!0;return!1}catch{return!1}}class hn{el;auth;t;callbacks;openState=!1;step="choose";pendingGoogleNick=!1;googleBusy=!1;inlineMsg="";nicknameDraft="";nicknameError="";isComposing=!1;vvHandler=null;constructor(e,t,a){this.auth=e,this.t=t,this.callbacks=a,this.el=document.createElement("div"),this.el.className="u1-login-backdrop",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.setAttribute("aria-label",t("ui.auth.heading"))}isOpenModal(){return this.openState}open(e="choose"){this.openState=!0,this.step=e,this.inlineMsg="",this.nicknameError="";const t=this.auth.getSession().displayName;this.nicknameDraft=t&&t.trim()?t.trim():He(),this.el.style.display="flex",this.attachVisualViewport(),this.render()}close(){this.openState&&(this.openState=!1,this.step="choose",this.inlineMsg="",this.nicknameError="",this.detachVisualViewport(),this.el.classList.remove("kb-open"),this.el.style.removeProperty("--u1-kb-pad"),this.el.style.display="none",this.el.innerHTML="")}attachVisualViewport(){this.detachVisualViewport();const e=window.visualViewport;if(!e)return;const t=()=>{if(!this.openState)return;const a=Math.max(0,window.innerHeight-e.height-e.offsetTop);a>80?(this.el.classList.add("kb-open"),this.el.style.setProperty("--u1-kb-pad",`${Math.round(a+16)}px`)):(this.el.classList.remove("kb-open"),this.el.style.removeProperty("--u1-kb-pad"))};this.vvHandler=t,e.addEventListener("resize",t),e.addEventListener("scroll",t)}detachVisualViewport(){const e=window.visualViewport;e&&this.vvHandler&&(e.removeEventListener("resize",this.vvHandler),e.removeEventListener("scroll",this.vvHandler)),this.vvHandler=null}render(){this.step==="privacy"?this.renderPrivacyStep():this.step==="nickname"?this.renderNicknameStep():this.renderChooseStep()}renderPrivacyStep(){const e=this.t;this.el.innerHTML=`
      <div class="u1-login-card u1-privacy-card">
        <div class="u1-login-head">
          <div class="u1-login-seal">${i(e("ui.game.sealText"))}</div>
          <h2 class="u1-login-title">${i(e("ui.auth.privacyTitle"))}</h2>
        </div>

        <div class="u1-privacy-list">
          <div class="u1-privacy-item">
            <strong>${i(e("ui.auth.privacySavedTitle"))}</strong>
            <p>${i(e("ui.auth.privacySavedBody"))}</p>
          </div>
          <div class="u1-privacy-item">
            <strong>${i(e("ui.auth.privacyNotSavedTitle"))}</strong>
            <p>${i(e("ui.auth.privacyNotSavedBody"))}</p>
          </div>
          <div class="u1-privacy-item">
            <strong>${i(e("ui.auth.privacyDeleteTitle"))}</strong>
            <p>${i(e("ui.auth.privacyDeleteBody"))}</p>
          </div>
        </div>

        <button type="button" class="u1-btn u1-btn-glass" style="width:100%" data-action="privacy-back">
          <span>${i(e("ui.common.confirm"))}</span>
        </button>
      </div>
    `,this.el.querySelector('[data-action="privacy-back"]')?.addEventListener("click",()=>{this.step="choose",this.render()})}renderChooseStep(){const e=this.t,a=this.auth.getConfig().serverLabel||e("ui.auth.serverLabel");this.el.innerHTML=`
      <div class="u1-login-card">
        <div class="u1-login-head">
          <div class="u1-login-seal">${i(e("ui.game.sealText"))}</div>
          <h2 class="u1-login-title">${i(e("ui.auth.heading"))}</h2>
          <p class="u1-login-sub">${i(e("ui.auth.sub"))}</p>
        </div>

        <div class="u1-login-actions">
          <button type="button" class="u1-google-signin-btn ${this.googleBusy?"is-busy":""}" data-action="google" ${this.googleBusy?"disabled":""}>
            ${dn}
            <span class="u1-google-signin-label">${i(this.googleBusy?e("ui.auth.signingIn"):e("ui.auth.googleBtn"))}</span>
          </button>

          <button type="button" class="u1-btn u1-btn-cta u1-guest-signin-btn" data-action="guest" ${this.googleBusy?"disabled":""}>
            <span>${i(e("ui.auth.guestBtn"))}</span>
          </button>
        </div>

        ${this.inlineMsg?`<div class="u1-login-inline-msg" role="status" aria-live="polite">${i(this.inlineMsg)}</div>`:""}

        <div class="u1-login-server-box" role="note">
          <span class="u1-test-server-badge">${i(a)}</span>
          <p class="u1-login-server-note">${i(e("ui.auth.testNotice"))}</p>
        </div>

        <button type="button" class="u1-login-privacy-link" data-action="open-privacy">
          ${i(e("ui.auth.privacyLink"))}
        </button>
      </div>
    `,this.el.querySelector('[data-action="google"]')?.addEventListener("click",()=>{this.googleBusy||(this.googleBusy=!0,this.inlineMsg="",this.render(),this.auth.signInGoogle().then(r=>{if(this.googleBusy=!1,!this.openState)return;if(r.ok){!!(r.hasNickname??r.session.hasNickname)&&!!r.session.displayName&&!/^무명객\d{4}$/.test(r.session.displayName)?(this.close(),this.callbacks.onEnteredAsGuest(r.session.displayName)):(this.pendingGoogleNick=!0,this.step="nickname",this.nicknameError="",this.nicknameDraft=r.session.displayName||He(),this.render());return}const o=r.code==="CANCELLED"?e("ui.auth.errCancelled"):r.code==="POPUP_BLOCKED"?e("ui.auth.errPopupBlocked"):r.message||e("ui.auth.errRetry");this.inlineMsg=o,this.render(),this.callbacks.onNotice(o)}))}),this.el.querySelector('[data-action="guest"]')?.addEventListener("click",()=>{this.googleBusy||(this.pendingGoogleNick=!1,this.step="nickname",this.nicknameError="",this.nicknameDraft.trim()||(this.nicknameDraft=He()),this.render())}),this.el.querySelector('[data-action="open-privacy"]')?.addEventListener("click",()=>{this.step="privacy",this.render()})}renderNicknameStep(){const e=this.t,a=this.auth.getConfig().serverLabel||e("ui.auth.serverLabel"),r=kt(this.nicknameDraft);this.el.innerHTML=`
      <div class="u1-login-card u1-nick-card">
        <div class="u1-login-head">
          <div class="u1-login-seal">${i(e("ui.game.sealText"))}</div>
          <h2 class="u1-login-title">${i(e("ui.nickname.heading"))}</h2>
          <p class="u1-login-sub">${i(e("ui.nickname.sub"))}</p>
        </div>

        <form class="u1-nick-form" data-ref="nickForm" novalidate>
          <div class="u1-nick-input-row">
            <input
              type="text"
              class="u1-nick-input"
              data-ref="nickInput"
              value="${i(this.nicknameDraft)}"
              placeholder="${i(e("ui.nickname.placeholder"))}"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              inputmode="text"
              enterkeyhint="done"
              aria-label="${i(e("ui.nickname.label"))}"
            />
            <button type="button" class="u1-btn u1-btn-glass u1-nick-random-btn" data-action="random-nick">
              <span>${i(e("ui.nickname.randomBtn"))}</span>
            </button>
          </div>

          <div class="u1-nick-meta-row">
            <span class="u1-nick-hint">${i(e("ui.nickname.ruleHint"))}</span>
            <span class="u1-nick-count ${r>Ae?"over":""}" data-ref="nickCount">${r} / ${Ae}자</span>
          </div>

          <div class="u1-nick-error" data-ref="nickError" role="alert" aria-live="polite" style="display:${this.nicknameError?"block":"none"}">
            ${i(this.nicknameError)}
          </div>

          <div class="u1-nick-btn-row">
            <button type="button" class="u1-btn u1-btn-glass u1-nick-back-btn" data-action="back-choose">
              <span>${i(e("ui.common.back"))}</span>
            </button>
            <button type="submit" class="u1-btn u1-btn-cta u1-nick-confirm-btn" data-action="confirm-nick">
              <span>${i(e("ui.nickname.confirmStart"))}</span>
            </button>
          </div>
        </form>

        <div class="u1-login-server-box" role="note">
          <span class="u1-test-server-badge">${i(a)}</span>
          <p class="u1-login-server-note">${i(e("ui.nickname.laterHint"))}</p>
        </div>
      </div>
    `;const o=this.el.querySelector('[data-ref="nickInput"]'),n=this.el.querySelector('[data-ref="nickCount"]'),d=this.el.querySelector('[data-ref="nickError"]'),c=this.el.querySelector('[data-ref="nickForm"]'),u=this.el.querySelector('[data-action="confirm-nick"]'),p=(h,b)=>{this.nicknameDraft=h;const f=kt(h);n&&(n.textContent=`${f} / ${Ae}자`,n.classList.toggle("over",f>Ae)),d&&this.nicknameError&&Ie(h).valid&&(this.nicknameError="",d.textContent="",d.style.display="none")};o&&(o.addEventListener("compositionstart",()=>{this.isComposing=!0}),o.addEventListener("compositionend",()=>{this.isComposing=!1,p(o.value)}),o.addEventListener("input",()=>{p(o.value)}),o.addEventListener("focus",()=>{window.setTimeout(()=>{u?.scrollIntoView({behavior:"smooth",block:"nearest"})},180)})),this.el.querySelector('[data-action="random-nick"]')?.addEventListener("click",()=>{const h=pi(this.nicknameDraft);this.nicknameDraft=h,this.nicknameError="",o&&(o.value=h,p(h)),d&&(d.textContent="",d.style.display="none")}),this.el.querySelector('[data-action="back-choose"]')?.addEventListener("click",()=>{this.step="choose",this.nicknameError="",this.render()}),c?.addEventListener("submit",h=>{if(h.preventDefault(),this.isComposing)return;const b=o?o.value:this.nicknameDraft,f=Ie(b);if(!f.valid||!f.cleaned){this.nicknameError=f.error||e("ui.nickname.invalidFallback"),d&&(d.textContent=this.nicknameError,d.style.display="block"),o?.focus();return}const x=f.cleaned;this.auth.checkNicknameAvailability(x).then(y=>{if(!y.available){this.nicknameError=y.reason||e("ui.nickname.duplicateError"),d&&(d.textContent=this.nicknameError,d.style.display="block");return}this.pendingGoogleNick?this.auth.setNickname(x).then(k=>{k.ok&&(this.pendingGoogleNick=!1,this.close(),this.callbacks.onEnteredAsGuest(k.nickname||x))}):this.auth.signInGuest(x).then(k=>{k.ok&&(this.close(),this.callbacks.onEnteredAsGuest(k.session.displayName))})})})}}class fn{el;t;onClose;openState=!1;activeCharId="huashan";lastSave=null;lastData=null;constructor(e,t){this.t=e,this.onClose=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="43",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",a=>{a.target===this.el&&this.onClose()})}isOpenModal(){return this.openState}open(e,t,a){this.openState=!0,this.lastSave=e,this.lastData=t,this.activeCharId=a||e.selectedCharacterId||"huashan",this.el.style.display="flex",this.render()}close(){this.openState&&(this.openState=!1,this.el.style.display="none",this.el.innerHTML="")}render(){if(!this.lastSave||!this.lastData)return;const e=this.lastSave,t=this.lastData,a=this.t,r=wa(t.meta),o=lt(t.characters),n=o.find(v=>v.id===this.activeCharId)??o[0],d=Pe(e,n.id,n),c=e.characterMastery[n.id]??{kills:0,survivalSec:0,runs:0,clears:0,score:0},u=Ye(c.score,t.meta),p=Math.max(0,r.findIndex(v=>v.id===u.id)),h=p<r.length-1?r[p+1]:null,b=a(u.nameKey)||u.fallbackName,f=h?Math.max(0,Math.min(100,Math.round((c.score-u.reqScore)/Math.max(1,h.reqScore-u.reqScore)*100))):100,x=n.color,y=et(x,.36),k=ot(x),S=v=>t.skills[v]?.name||rt[v]||v,T=o.map(v=>{const w=e.characterMastery[v.id],R=Ye(w?.score??0,t.meta),P=a(R.nameKey)||R.fallbackName,G=v.id===n.id,I=Pe(e,v.id,v);return`
          <button
            type="button"
            class="u1-mastery-sect-chip ${G?"active":""} ${I?"":"locked"}"
            data-mastery-char="${i(v.id)}"
            style="--chip-color:${i(v.color)}"
          >
            <div class="u1-mastery-chip-avatar">${me(v.id,v.color,v.secondaryColor,"avatar",v.name,!I)}</div>
            <div class="u1-mastery-chip-sect">${i(v.sect.replace(/파$|사$/,""))}</div>
            <div class="u1-mastery-chip-rank">${i(P)}</div>
          </button>
        `}).join(""),C=r.map((v,w)=>{const R=a(v.nameKey)||v.fallbackName;return`
          <div class="u1-rank-step ${w<=p?"reached":""} ${w===p?"current":""}">
            <span class="u1-rank-dot"></span>
            <span class="u1-rank-lbl">${i(R)}</span>
          </div>
        `}).join(""),E=r.map((v,w)=>{const R=a(v.nameKey)||v.fallbackName,P=n.masteryTraits?.[v.id],G=w===0,I=w===p,j=w<=p,W=Math.max(0,v.reqScore-c.score),Z=St(P?.name||(G?`${n.sect} 입문`:`${R} 비전 특성`)),J=St(P?.desc||(G?`시작 무공 ${S(n.startSkill)} · 절기 ${S(n.sectSkill)} · 절초 ${S(n.ultimate)}`:"문파 숙련이 쌓이면 고유 효과가 열린다.")),le=v.reqScore<=0?"기본 경지":`필요 숙련 ${H(v.reqScore)}점`,ce=I?'<span class="u1-path-pill u1-trait-now-pill">현재 위치</span>':j?`<span class="u1-path-pill cleared">${i(a("ui.mastery.traitOpen"))}</span>`:`<span class="u1-path-pill">${i(`${H(W)}점 남음`)}</span>`;return`
          <div class="u1-trait-card ${j?"unlocked":"locked"} ${I?"current":""}" data-rank-id="${i(v.id)}">
            <div class="u1-trait-head">
              <span class="u1-trait-rank-pill ${j?"unlocked":""} ${I?"current":""}">${w+1}단 · ${i(R)}</span>
              <span class="u1-trait-name">${i(Z)}</span>
              ${ce}
            </div>
            <div class="u1-trait-desc">${i(J)}</div>
            <div class="u1-trait-req">${i(le)}</div>
          </div>
        `}).join(""),$=h?`${H(c.score)} / ${H(h.reqScore)}점 · ${a(h.nameKey)||h.fallbackName}까지`:`${H(c.score)}점 · 최고 경지 달성`;this.el.innerHTML=`
      <div
        class="u1-sheet-panel u1-hub-sheet"
        style="--sect-color:${i(x)};--sect-glow:${y};--sect-contrast:${k}"
      >
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div>
            <div class="u1-sheet-title">${i(a("ui.mastery.title"))}</div>
            <div class="u1-sheet-sub">${i(a("ui.mastery.sub"))}</div>
          </div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${i(a("ui.common.close"))}">
            ${L("close",18)}
          </button>
        </div>

        <div class="u1-mastery-strip">${T}</div>

        <div class="u1-sheet-body">
          <section class="u1-mastery-hero-card">
            <div style="display:flex;align-items:center;gap:12px">
              <div style="width:54px;height:54px;flex-shrink:0">
                ${me(n.id,n.color,n.secondaryColor,"avatar",n.name,!d)}
              </div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;gap:7px">
                  <span style="font-size:18px;font-weight:800;color:#fff">${i(n.sect)} ${i(n.name)}</span>
                  <span class="u1-path-pill cleared">${i(b)}</span>
                </div>
                <div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px">
                  출전 ${H(c.runs)}회 · 수호 ${H(c.clears)}회 · 처치 ${H(c.kills)} · 누적 ${he(c.survivalSec)}
                </div>
              </div>
            </div>

            <div class="u1-rank-ladder">${C}</div>

            <div class="u1-unlock-row" style="margin-top:6px">
              <div class="u1-unlock-row-head">
                <span>${i($)}</span>
                <span class="u1-unlock-meta">${f}%</span>
              </div>
              <div class="u1-unlock-track">
                <div class="u1-unlock-fill" style="width:${f}%"></div>
              </div>
            </div>
          </section>

          <div class="u1-section-label">${i(a("ui.mastery.traitsTitle"))} (${r.length}단)</div>
          <div class="u1-trait-list">${E}</div>
        </div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${i(a("ui.common.close"))}</span>
          </button>
        </div>
      </div>
    `,Ce(this.el),this.el.querySelectorAll('[data-action="close"]').forEach(v=>{v.addEventListener("click",()=>this.onClose())}),this.el.querySelectorAll("[data-mastery-char]").forEach(v=>{v.addEventListener("click",()=>{const w=v.dataset.masteryChar;w&&w!==this.activeCharId&&(this.activeCharId=w,this.render())})})}}const bn=4e3;class mn{el;t;callbacks;activeTip=null;leftHandMode=!1;keyboardMode=!0;autoHideTimer=null;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-coach-layer",this.el.style.display="none"}setLeftHandMode(e){this.leftHandMode=e,this.activeTip&&this.render(this.activeTip)}setKeyboardMode(e){this.keyboardMode!==e&&(this.keyboardMode=e,this.activeTip&&this.render(this.activeTip))}getActiveTip(){return this.activeTip}maybeShow(e,t){return t.dismissedAll||t.seenTips.includes(e)||this.activeTip===e?!1:(this.clearTimer(),this.activeTip=e,this.el.style.display="block",this.render(e),this.autoHideTimer=window.setTimeout(()=>{const a=this.activeTip;this.hide(),a&&this.callbacks.onDismissTip(a)},bn),!0)}dismissIfActive(e,t=!1){this.activeTip===e&&(this.hide(),t&&this.callbacks.onDismissTip(e))}hide(){this.clearTimer(),this.activeTip&&(this.activeTip=null,this.el.style.display="none",this.el.innerHTML="")}clearTimer(){this.autoHideTimer!==null&&(window.clearTimeout(this.autoHideTimer),this.autoHideTimer=null)}render(e){const t=this.t,a=this.leftHandMode?"beside-left":"beside-right";let r=this.keyboardMode?t("ui.tip.dash.kbd"):t("ui.tip.dash.touch"),o=`${a} tip-dash`;e==="ultimate"?(r=this.keyboardMode?t("ui.tip.ultimate.kbd"):t("ui.tip.ultimate.touch"),o=`${a} tip-ultimate`):e==="chest"?(r=t("ui.tip.chest.short"),o="pos-bottom-edge tip-chest"):e==="levelUp"?(r=t("ui.tip.levelUp.short"),o="pos-levelup-mini tip-levelUp"):e==="qiGauge"&&(r=t("ui.tip.qiGauge.short"),o="pos-bottom-edge tip-qi"),this.el.innerHTML=`
      <div class="u1-coach-mini ${o}" role="status" aria-live="polite" data-tip-id="${e}">
        <span class="u1-coach-mini-text">${i(r)}</span>
        <button type="button" class="u1-coach-mini-close" data-action="ok" aria-label="${i(t("ui.common.close"))}">✕</button>
      </div>
    `,this.el.querySelector('[data-action="ok"]')?.addEventListener("click",()=>{const n=this.activeTip;this.hide(),n&&this.callbacks.onDismissTip(n)})}}function Ei(s){const t=[{label:s("ui.controls.move"),keys:"WASD · 방향키 / 끌기",wide:!0},{label:s("ui.controls.dash"),keys:"빠르게 쓸기 · Space",wide:!0,sub:s("ui.controls.dashSub")},{label:s("ui.controls.ultimate"),keys:"E"},{label:s("ui.controls.cards"),keys:"1 · 2 · 3"},{label:s("ui.controls.pause"),keys:"Esc / P"},{label:s("ui.controls.mute"),keys:"M"}].map(r=>`
        <div class="u1-ctrl-item ${r.wide?"wide":""}">
          <div class="u1-ctrl-main-row">
            <span class="u1-ctrl-label">${i(r.label)}</span>
            <kbd class="u1-ctrl-kbd">${i(r.keys)}</kbd>
          </div>
          ${r.sub?`<div class="u1-ctrl-sub">${i(r.sub)}</div>`:""}
        </div>
      `).join(""),a=`
    <div class="u1-ctrl-tech-list">
      <div class="u1-ctrl-tech-row">
        <span class="u1-ctrl-tech-tag">${i(s("ui.controls.qiChargeLabel"))}</span>
        <span class="u1-ctrl-tech-desc">${i(s("ui.controls.qiChargeDesc"))}</span>
      </div>
      <div class="u1-ctrl-tech-row">
        <span class="u1-ctrl-tech-tag">${i(s("ui.controls.postDashLabel"))}</span>
        <span class="u1-ctrl-tech-desc">${i(s("ui.controls.postDashDesc"))}</span>
      </div>
    </div>
  `;return`
    <div class="u1-section-label">${i(s("ui.controls.heading"))}</div>
    <div class="u1-controls-table" role="region" aria-label="${i(s("ui.controls.heading"))}">
      ${t}
    </div>
    ${a}
  `}class xn{el;t;callbacks;open=!1;confirmAbandon=!1;lastSnap=null;lastSkills=null;lastSettings=null;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true")}show(e,t,a){this.lastSnap=e,this.lastSkills=t,a&&(this.lastSettings=a),!this.open&&(this.open=!0,this.confirmAbandon=!1,this.el.style.display="flex",this.render(e,t))}refreshAudio(e){if(this.lastSettings=e,!this.open||!this.lastSnap||!this.lastSkills)return;const t=!e.muted&&e.bgmEnabled!==!1,a=!e.muted&&e.sfxEnabled!==!1,r=this.el.querySelector('[data-action="pause-toggle-bgm"]'),o=this.el.querySelector('[data-action="pause-toggle-sfx"]');r&&(r.classList.toggle("off",!t),r.setAttribute("aria-pressed",String(t)),r.innerHTML=L(t?"musicOn":"musicOff",16)),o&&(o.classList.toggle("off",!a),o.setAttribute("aria-pressed",String(a)),o.innerHTML=L(a?"sfxOn":"sfxOff",16))}hide(){this.open&&(this.open=!1,this.confirmAbandon=!1,this.el.style.display="none",this.el.innerHTML="")}renderEvoGuide(e,t){const a=this.t,r=new Set(e.passives.map(n=>n.id)),o=[];for(const n of e.weapons){if(n.evolved){o.push(`
          <div class="u1-evo-row awakened">
            <span class="u1-evo-pair">${i(n.name)}</span>
            <span class="u1-path-pill cleared">${i(a("ui.pause.evoAwakened"))}</span>
          </div>
        `);continue}const d=t[n.id];if(!d?.evolve)continue;const c=d.evolve.needs,u=d.evolve.into,p=t[c]?.name??c,h=t[u]?.name??u,b=r.has(c);o.push(`
        <div class="u1-evo-row ${b?"ready":""}">
          <span class="u1-evo-pair">${i(n.name)} + ${i(p)} → <strong>${i(h)}</strong></span>
          <span class="u1-path-pill ${b?"cleared":""}">${i(b?a("ui.pause.evoReady"):a("ui.pause.evoMissing",{partner:p}))}</span>
        </div>
      `)}return o.length===0?"":`
      <div class="u1-section-label">${i(a("ui.pause.evoGuideTitle"))}</div>
      <div class="u1-evo-list">${o.join("")}</div>
    `}render(e,t){const a=this.t,r=Math.max(0,Math.round(((e.stats?.might??1)-1)*100));let o="";for(let x=0;x<qa;x+=1){const y=e.weapons[x];if(!y)o+=`<div class="u1-equip-chip empty"><div class="u1-equip-meta">${i(a("ui.pause.emptySlot"))}</div></div>`;else{const k=y.evolved?`${a("ui.levelup.badgeAwaken")}${y.totalDamage?` · ${We(y.totalDamage)}`:""}`:`${y.level}${a("ui.common.starSuffix")}${y.totalDamage?` · ${We(y.totalDamage)}`:""}`,S=La(y.id,e.characterId,t,void 0,y.sectOwnerId,y.isOwnSectSkill);let T=[];if(y.powerBreakdown&&y.powerBreakdown.length>0)T=y.powerBreakdown.map($=>({label:$.label,pct:Math.round($.pct)}));else{const $=S.isOwnSect,v=S.basePowerPct;T.push({label:$?"본문":"기본",pct:v}),r>0&&T.push({label:"수련·내공",pct:r})}const C=typeof y.powerTotalPct=="number"?Math.round(y.powerTotalPct):T.reduce(($,v)=>$+v.pct,0),E=T.length>1?T.map(($,v)=>v===0?`${$.label} ${$.pct}%`:`+ ${$.label} ${$.pct}%`).join(" "):S.isOwnSect?`기본 100% + 본문 ${S.ownBonusPct}%`:"";o+=`
          <div class="u1-equip-chip weapon-chip ${S.isOwnSect?"own-sect":""}">
            <div class="u1-equip-icon">${$e(y.icon,28)}</div>
            <div class="u1-equip-body">
              <div class="u1-equip-name">${i(y.name)}</div>
              <div class="u1-equip-meta u1-tabular-num">${i(k)}</div>
              <div class="u1-equip-pwr-row">
                <div class="u1-equip-pwr-head">
                  <span class="u1-equip-pwr-total ${S.isOwnSect?"own":""} u1-tabular-num">위력 ${C}%</span>
                  <button type="button" class="u1-pwr-qbtn mini" data-action="open-power-help" aria-label="위력 보는 법">?</button>
                </div>
                ${E?`<span class="u1-equip-pwr-detail u1-tabular-num">${i(E)}</span>`:""}
              </div>
            </div>
          </div>
        `}}let n="";for(let x=0;x<Oa;x+=1){const y=e.passives[x];y?n+=`
          <div class="u1-equip-chip">
            <div class="u1-equip-icon passive">${$e(y.icon,28)}</div>
            <div style="min-width:0">
              <div class="u1-equip-name">${i(y.name)}</div>
              <div class="u1-equip-meta">${y.level}${i(a("ui.common.starSuffix"))}${y.summary?` · ${i(y.summary)}`:""}</div>
            </div>
          </div>
        `:n+=`<div class="u1-equip-chip empty"><div class="u1-equip-meta">${i(a("ui.pause.emptySlot"))}</div></div>`}const d=e.stats,c=`
      <div class="u1-stat-pills">
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${i(a("ui.pause.statMight"))}</div>
          <div class="u1-stat-pill-v">${Math.round((d?.might??1)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${i(a("ui.pause.statCooldown"))}</div>
          <div class="u1-stat-pill-v">${Math.round((d?.cooldown??1)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${i(a("ui.pause.statArea"))}</div>
          <div class="u1-stat-pill-v">${Math.round((d?.area??1)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${i(a("ui.pause.statMove"))}</div>
          <div class="u1-stat-pill-v">${(d?.moveSpeed??3.2).toFixed(1)}</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${i(a("ui.pause.statCrit"))}</div>
          <div class="u1-stat-pill-v">${Math.round((d?.critChance??.05)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${i(a("ui.pause.statArmor"))}</div>
          <div class="u1-stat-pill-v">${Math.round(d?.armor??0)}</div>
        </div>
      </div>
    `,u=X[e.characterId]??X.huashan,p=me(e.characterId,e.sectColor||u.color,u.secondaryColor,"avatar",u.name),h=this.renderEvoGuide(e,t),b=!this.lastSettings?.muted&&this.lastSettings?.bgmEnabled!==!1,f=!this.lastSettings?.muted&&this.lastSettings?.sfxEnabled!==!1;this.el.innerHTML=`
      <div class="u1-sheet-panel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head u1-pause-sheet-head">
          <div style="display:flex;align-items:center;gap:10px;min-width:0">
            <div class="u1-sheet-avatar-wrap">${p}</div>
            <div style="min-width:0">
              <div class="u1-sheet-title">${i(a("ui.pause.title"))}</div>
              <div class="u1-sheet-sub">${he(e.elapsedSec)} · ${i(a("ui.common.levelPrefix"))} ${e.level} · ${i(a("ui.hud.kills"))} ${H(e.kills)}</div>
            </div>
          </div>
          <div class="u1-pause-head-right">
            <div class="u1-quick-audio-row compact" role="group" aria-label="빠른 소리 켬 끔">
              <button
                type="button"
                class="u1-quick-audio-btn ${b?"":"off"}"
                data-action="pause-toggle-bgm"
                aria-pressed="${b}"
                aria-label="${i(`${a("ui.audio.bgmLabel")} ${a(b?"ui.audio.stateOn":"ui.audio.stateOff")}`)}"
                title="${i(a("ui.audio.bgmLabel"))}"
              >${L(b?"musicOn":"musicOff",16)}</button>
              <button
                type="button"
                class="u1-quick-audio-btn ${f?"":"off"}"
                data-action="pause-toggle-sfx"
                aria-pressed="${f}"
                aria-label="${i(`${a("ui.audio.sfxLabel")} ${a(f?"ui.audio.stateOn":"ui.audio.stateOff")}`)}"
                title="${i(a("ui.audio.sfxLabel"))}"
              >${L(f?"sfxOn":"sfxOff",16)}</button>
            </div>
            <span class="u1-silver-chip">${L("silver",14)} ${H(e.silver)}</span>
          </div>
        </div>

        <div class="u1-sheet-body">
          <div class="u1-section-label">${i(a("ui.pause.equippedWeapons"))} (${e.weapons.length}/${qa})</div>
          <div class="u1-equip-grid">${o}</div>

          <div class="u1-section-label">${i(a("ui.pause.equippedPassives"))} (${e.passives.length}/${Oa})</div>
          <div class="u1-equip-grid">${n}</div>

          ${h}

          ${c}

          ${Ei(a)}
        </div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-cta" data-action="resume">
            ${L("play",18)}
            <span>${i(a("ui.pause.resume"))}</span>
          </button>
          <div class="u1-sheet-foot-row u1-pause-foot-3">
            <button type="button" class="u1-btn u1-btn-glass" data-action="open-help">
              <span>${i(a("ui.settings.openHelp"))}</span>
            </button>
            <button type="button" class="u1-btn u1-btn-glass" data-action="settings">
              ${L("settings",16)}
              <span>${i(a("ui.pause.settings"))}</span>
            </button>
            <button type="button" class="u1-btn ${this.confirmAbandon?"u1-btn-danger":"u1-btn-glass"}" data-action="abandon">
              <span>${i(this.confirmAbandon?a("ui.pause.abandonConfirm"):a("ui.pause.abandon"))}</span>
            </button>
          </div>
        </div>
      </div>
    `,Ce(this.el),Xe(this.el),this.el.querySelector('[data-action="pause-toggle-bgm"]')?.addEventListener("click",()=>this.callbacks.onToggleBgm?.()),this.el.querySelector('[data-action="pause-toggle-sfx"]')?.addEventListener("click",()=>this.callbacks.onToggleSfx?.()),this.el.querySelector('[data-action="resume"]')?.addEventListener("click",()=>this.callbacks.onResume()),this.el.querySelector('[data-action="settings"]')?.addEventListener("click",()=>this.callbacks.onOpenSettings()),this.el.querySelector('[data-action="open-help"]')?.addEventListener("click",()=>this.callbacks.onOpenHelp?.("power")),this.el.querySelectorAll('[data-action="open-power-help"]').forEach(x=>{x.addEventListener("click",y=>{y.stopPropagation(),this.callbacks.onOpenHelp?.("power")})}),this.el.querySelector('[data-action="abandon"]')?.addEventListener("click",()=>{this.confirmAbandon?this.callbacks.onAbandon():(this.confirmAbandon=!0,this.render(e,t))})}}const Li="gupa_pwa_hint_dismissed_v1",vn="구파일방: 혈월의 밤 — 무협 생존 액션",ti="구파일방: 혈월의 밤",ia="붉은 달 아래 열 문파의 산문을 지켜 내는 무협 생존 액션. 해가 뜰 때까지만 버텨라.",ai="./assets/pwa/og-image.png";let Qe=null,ii=!1;const ba=new Set;function It(s,e){typeof document>"u"||document.head.querySelector(s)||document.head.appendChild(e())}function be(s,e,t){if(typeof document>"u")return;let a=document.head.querySelector(`meta[${s}="${e}"]`);a||(a=document.createElement("meta"),a.setAttribute(s,e),document.head.appendChild(a)),a.content=t}function yn(){if(typeof document>"u"||ii)return;ii=!0,document.title=vn;const s=document.head.querySelector('link[rel="icon"]');if(s)s.type="image/png",s.sizes.value="32x32",s.href="./assets/pwa/favicon-32.png";else{const e=document.createElement("link");e.rel="icon",e.type="image/png",e.setAttribute("sizes","32x32"),e.href="./assets/pwa/favicon-32.png",document.head.appendChild(e)}It('link[rel="icon"][sizes="64x64"]',()=>{const e=document.createElement("link");return e.rel="icon",e.type="image/png",e.setAttribute("sizes","64x64"),e.href="./assets/pwa/favicon-64.png",e}),be("name","description",ia),be("property","og:type","website"),be("property","og:locale","ko_KR"),be("property","og:title",ti),be("property","og:description",ia),be("property","og:image",ai),be("property","og:image:width","1200"),be("property","og:image:height","630"),be("name","twitter:card","summary_large_image"),be("name","twitter:title",ti),be("name","twitter:description",ia),be("name","twitter:image",ai),It('link[rel="manifest"]',()=>{const e=document.createElement("link");return e.rel="manifest",e.href="./manifest.webmanifest",e}),be("name","theme-color","#0a0e1b"),be("name","apple-mobile-web-app-capable","yes"),be("name","apple-mobile-web-app-status-bar-style","black-translucent"),be("name","mobile-web-app-capable","yes"),be("name","apple-mobile-web-app-title","구파일방"),It('link[rel="apple-touch-icon"]',()=>{const e=document.createElement("link");return e.rel="apple-touch-icon",e.href="./assets/pwa/apple-touch-icon.png",e}),It('link[rel="apple-touch-startup-image"]',()=>{const e=document.createElement("link");return e.rel="apple-touch-startup-image",e.href="./assets/pwa/splash-portrait.png",e}),window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),Qe=e,ba.forEach(t=>t())}),window.addEventListener("appinstalled",()=>{Qe=null,ma(),ba.forEach(e=>e())})}function Ci(){if(typeof window>"u")return!1;try{return window.matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches?!0:!!navigator.standalone}catch{return!1}}function kn(){try{return sessionStorage.getItem(Li)==="1"}catch{return!1}}function ma(){try{sessionStorage.setItem(Li,"1")}catch{}}function xa(){return Qe!==null}async function Ti(){if(!Qe)return"unavailable";try{await Qe.prompt();const s=await Qe.userChoice;return Qe=null,ba.forEach(e=>e()),s.outcome}catch{return"unavailable"}}function wn(){return typeof document<"u"&&!!document.fullscreenElement}async function Sn(){if(typeof document>"u")return!1;try{if(document.fullscreenElement)return await document.exitFullscreen(),!1;const s=document.documentElement;if(s.requestFullscreen){await s.requestFullscreen();try{const e=screen.orientation;e&&typeof e.lock=="function"&&await e.lock("portrait")}catch{}return!0}}catch{}return!1}const $n=[{id:"fastestClear",labelKey:"ui.ranking.tabFastest"},{id:"bestTime",labelKey:"ui.ranking.tabSurvival"},{id:"mostKills",labelKey:"ui.ranking.tabKills"},{id:"bySect",labelKey:"ui.ranking.tabSect"}];function Mn(s){try{const e=new Date(s),t=String(e.getMonth()+1).padStart(2,"0"),a=String(e.getDate()).padStart(2,"0");return`${t}.${a}`}catch{return"--.--"}}function En(){try{const s=new URLSearchParams(window.location.search);return s.get("ranking")==="1"||s.get("ranking")==="true"||s.get("ranking")==="global"}catch{return!1}}function Ln(){try{return new URLSearchParams(window.location.search).get("ranking")==="global"?"global":"local"}catch{return"local"}}function si(){try{const s=window,e=s.__game?.leaderboardProvider??s.__game?.globalLeaderboard??s.__GUPA_LEADERBOARD_PROVIDER__;if(!e||typeof e!="object"||typeof e.isEnabled=="function"&&!e.isEnabled())return null;if(typeof e.queryGlobal=="function"||typeof e.fetchTop=="function")return e}catch{}return null}class Cn{el;t;callbacks;openState=!1;scope="local";category="bestTime";stageFilter="all";sectFilter="all";save=null;data=null;nickname="";authConfig=null;highlightRunId=null;prevBestRank=null;isTabCrossFade=!1;globalLoading=!1;globalError="";globalEntries=[];globalMyEntry=null;globalQueryKey="";globalReqSeq=0;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop u1-rank-backdrop",this.el.style.zIndex="43",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.setAttribute("aria-label",e("ui.ranking.title")),this.el.addEventListener("click",a=>{a.target===this.el&&this.callbacks.onClose()})}isOpenModal(){return this.openState}open(e,t,a,r,o){ie("ranking"),this.openState=!0,this.save=e,this.data=t,this.nickname=a,this.authConfig=r??null,o?.scope&&(this.scope=o.scope),o?.category&&(this.category=o.category),this.highlightRunId=o?.highlightRunId??null,this.prevBestRank=o?.prevBestRank??null,this.isTabCrossFade=!1,this.el.style.display="flex",this.render()}refresh(e,t){this.save=e,this.nickname=t,this.openState&&(this.isTabCrossFade=!1,this.render())}close(){this.openState&&(ie("ranking"),this.openState=!1,this.highlightRunId=null,this.prevBestRank=null,this.isTabCrossFade=!1,this.el.style.display="none",this.el.innerHTML="")}renderMetricPrimary(e){return this.category==="mostKills"?`${H(e.kills)}명`:he(e.elapsedSec)}renderMetricSub(e){const t=Me.find(r=>r.id===e.stageId),a=t?`${t.order}장`:e.stageId;return this.category==="mostKills"?`${a} · ${he(e.elapsedSec)}`:this.category==="fastestClear"?`${a} 돌파 · ${H(e.kills)}처치`:`${a}${e.victory?" 돌파":""} · ${H(e.kills)}처치`}renderRowHtml(e,t,a={}){const r=this.data,o=r?.characters[e.characterId]??X[e.characterId]??X.huashan,n=e.companionId?r?.characters[e.companionId]??X[e.companionId]??null:null,d=e.rank===1?"rank-1":e.rank===2?"rank-2":e.rank===3?"rank-3":"rank-n",c=!a.reduceMotion&&e.rank<=3&&!a.isPinned?"has-medal-sheen":"",u=[!a.isPinned&&!a.reduceMotion?"u1-rank-row-enter":"",a.isNewRise&&!a.reduceMotion?"u1-rank-row-rise":"",a.isPushedDown&&!a.reduceMotion?"u1-rank-row-pushed":"",c].filter(Boolean).join(" "),p=[`--u1-rank-idx:${Math.min(t,12)}`];a.isNewRise&&a.riseFromPx&&p.push(`--u1-rise-from:${Math.round(a.riseFromPx)}px`);const h=a.isPinned?"":`data-rank-num="${e.rank}"`,b=`<div class="u1-rank-badge u1-tabular-num ${d}" ${h}>${e.rank}</div>`,f=me(e.characterId,o.color,o.secondaryColor,"avatar",o.name),x=n?`<span class="u1-rank-tag ally">동행·${i(n.sect)}</span>`:'<span class="u1-rank-tag solo">독행</span>',y=`<span class="u1-rank-tag train u1-tabular-num">수련${e.trainingLevels}</span>`,k=Mn(e.timestamp),S=e.versionUnverified?`<span class="u1-rank-ver-tag unverified">${i(e.versionNote||"판본 미확인")}</span>`:e.isLegacyBuild?`<span class="u1-rank-ver-tag legacy">${i(e.versionNote||"이전 판")}</span>`:"",T=e.isLegacyBuild&&!a.isPinned?"is-legacy":"";let C="";if(a.isNewRise){const w=a.rankDelta??0,R=w>0?`▲${w}`:"신규";C=`<span class="u1-rank-delta-chip" role="status">${i(R)}</span>`}const E=this.category==="mostKills"?"kills":"time",$=this.category==="mostKills"?e.kills:e.elapsedSec,v=a.isPinned?"":`data-rank-score="${Math.round($)}" data-score-type="${E}"`;return`
      <div class="u1-rank-row ${d} ${e.isMe?"is-me":""} ${T} ${a.isPinned?"pinned":""} ${u}" style="${p.join(";")}">
        ${b}
        <div class="u1-rank-avatar" style="--sect-color:${i(o.color)}">${f}</div>
        <div class="u1-rank-main">
          <div class="u1-rank-top-line">
            <div class="u1-rank-name-line">
              <strong class="u1-rank-nick">${i(e.nickname)}</strong>
              ${C}
              ${S}
              ${a.isPinned?'<span class="u1-rank-my-chip">내 최고</span>':""}
            </div>
            <span class="u1-rank-sect">${i(o.sect)}</span>
          </div>
          <div class="u1-rank-bottom-line">
            <div class="u1-rank-meta-line">
              ${y}
              ${x}
            </div>
            <div class="u1-rank-score-sub u1-tabular-num">${i(this.renderMetricSub(e))}</div>
          </div>
        </div>
        <div class="u1-rank-right-col">
          <div class="u1-rank-score-val u1-tabular-num" ${v}>${i(this.renderMetricPrimary(e))}</div>
          <div class="u1-rank-date u1-tabular-num">${i(k)}</div>
        </div>
      </div>
    `}render(){if(!this.save||!this.data)return;ie("ranking");const e=this.t,t=jt(),a=this.authConfig?.serverLabel||e("ui.auth.serverLabel"),r=$n.map(b=>`
        <button
          type="button"
          class="u1-rank-cat-btn ${this.category===b.id?"active":""}"
          data-cat="${b.id}"
        >
          <span>${i(e(b.labelKey))}</span>
        </button>
      `).join("");let o="";if(this.scope==="local"||si())if(this.category==="bySect"){const b=lt(this.data.characters);o=`<div class="u1-rank-filter-bar" role="tablist" aria-label="문파 걸러보기">${[`<button type="button" class="u1-rank-filter-pill ${this.sectFilter==="all"?"active":""}" data-sect-filter="all">전체 문파</button>`,...b.map(x=>`
              <button
                type="button"
                class="u1-rank-filter-pill ${this.sectFilter===x.id?"active":""}"
                data-sect-filter="${i(x.id)}"
              >${i(x.sect)}</button>
            `)].join("")}</div>`}else o=`<div class="u1-rank-filter-bar" role="tablist" aria-label="장 걸러보기">${[`<button type="button" class="u1-rank-filter-pill ${this.stageFilter==="all"?"active":""}" data-stage-filter="all">전체 장</button>`,...Me.map(f=>`
              <button
                type="button"
                class="u1-rank-filter-pill ${this.stageFilter===f.id?"active":""}"
                data-stage-filter="${i(f.id)}"
              >${f.order}장</button>
            `)].join("")}</div>`;const n=si();let d="",c="",u=[];if(this.scope==="global")if(!n)d=`
          <div class="u1-rank-locked-card" role="status">
            <div class="u1-rank-locked-icon">${L("lock",28)}</div>
            <span class="u1-test-server-badge">${i(a)}</span>
            <h3 class="u1-rank-locked-title">${i(e("ui.ranking.globalLockedTitle"))}</h3>
            <p class="u1-rank-locked-desc">${i(e("ui.ranking.globalLockedDesc"))}</p>
            <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="switch-local">
              <span>${i(e("ui.ranking.viewMyRecords"))}</span>
            </button>
          </div>
        `;else{const b=`${this.category}:${this.stageFilter}:${this.sectFilter}`;this.globalQueryKey!==b&&!this.globalLoading&&this.triggerGlobalFetch(n,b);const f='<div class="u1-rank-guest-hint">현재 판본 상위 50 · 게스트도 열람 가능하며 구글 연결 시 기록이 등록됩니다</div>';if(this.globalLoading){const x=Array.from({length:5},()=>`
            <div class="u1-rank-skel-row" aria-hidden="true">
              <span class="u1-skel-dot"></span>
              <span class="u1-skel-avatar"></span>
              <div class="u1-skel-lines"><span class="u1-skel-line w70"></span><span class="u1-skel-line w45"></span></div>
              <span class="u1-skel-score"></span>
            </div>
          `).join("");d=`${f}<div class="u1-rank-list" aria-busy="true">${x}</div>`}else if(this.globalError)d=`
            ${f}
            <div class="u1-rank-locked-card" role="alert">
              <h3 class="u1-rank-locked-title">${i(this.globalError)}</h3>
              <div style="display:flex;gap:8px;justify-content:center">
                <button type="button" class="u1-btn u1-btn-sect u1-compact-btn" data-action="retry-global"><span>다시 불러오기</span></button>
                <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="switch-local"><span>${i(e("ui.ranking.viewMyRecords"))}</span></button>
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
              ${u.map((y,k)=>this.renderRowHtml(y,k,{isPinned:!1,reduceMotion:t.reduceMotion})).join("")}
            </div>
          `;const x=this.globalMyEntry??u.find(y=>y.isMe)??null;x&&(c=`
              <div class="u1-rank-my-pinned" aria-label="내 순위 고정">
                <div class="u1-rank-pinned-label">내 전체 순위</div>
                ${this.renderRowHtml(x,0,{isPinned:!0,reduceMotion:t.reduceMotion})}
              </div>
            `)}}else if(u=mt(this.save,this.nickname,{category:this.category,stageId:this.stageFilter,characterId:this.sectFilter}),u.length===0){const b=this.category==="fastestClear"?e("ui.ranking.emptyClear"):e("ui.ranking.emptyLocal");d=`
          <div class="u1-rank-empty">
            <div class="u1-rank-empty-icon">${L("trophy",26)}</div>
            <p class="u1-rank-empty-text">${i(b)}</p>
            ${this.callbacks.onStartPlay?`<button type="button" class="u1-btn u1-btn-cta u1-compact-btn" data-action="start-play">${i(e("ui.ranking.startRunBtn"))}</button>`:""}
          </div>
        `}else{const b=this.highlightRunId?u.findIndex(S=>S.id===this.highlightRunId):-1,f=b>=0?Math.max(0,u.length-1-b):0,x=b>=0?this.prevBestRank&&this.prevBestRank>u[b].rank?this.prevBestRank-u[b].rank:f:0,y=Math.min(260,Math.max(64,f*66));d=`
          <div class="u1-rank-list" role="list">
            ${u.map((S,T)=>this.renderRowHtml(S,T,{isPinned:!1,isNewRise:T===b,isPushedDown:b>=0&&T>b,riseFromPx:y,rankDelta:x,reduceMotion:t.reduceMotion})).join("")}
          </div>
        `;const k=u[0];c=`
          <div class="u1-rank-my-pinned" aria-label="내 최고 기록 고정">
            <div class="u1-rank-pinned-label">${i(e("ui.ranking.myPinnedLabel"))}</div>
            ${this.renderRowHtml(k,0,{isPinned:!0,isNewRise:b===0,rankDelta:b===0?x:0,reduceMotion:t.reduceMotion})}
          </div>
        `}const p=this.isTabCrossFade&&!t.reduceMotion?"u1-rank-crossfade":"";this.el.innerHTML=`
      <div class="u1-sheet-panel u1-rank-panel ${t.reduceMotion?"u1-motion-reduced":""}" data-ref="rankPanel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head u1-rank-head">
          <div class="u1-rank-head-title-wrap">
            <div class="u1-sheet-title">${i(e("ui.ranking.title"))}</div>
            <span class="u1-rank-head-nick">${i(this.nickname)}</span>
          </div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${i(e("ui.common.close"))}">
            ${L("close",18)}
          </button>
        </div>

        <div class="u1-rank-controls">
          <div class="u1-rank-scope-seg" role="tablist" aria-label="순위 범위">
            <button type="button" class="u1-rank-scope-btn ${this.scope==="local"?"active":""}" data-scope="local">
              <span>${i(e("ui.ranking.scopeLocal"))}</span>
            </button>
            <button type="button" class="u1-rank-scope-btn ${this.scope==="global"?"active":""}" data-scope="global">
              ${n?"":L("lock",13)}
              <span>${i(e("ui.ranking.scopeGlobal"))}</span>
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
    `,Ce(this.el);const h=this.el.querySelector('[data-ref="rankPanel"]');if(this.scope==="local"&&u.length>0){const b=u.length;this.el.querySelectorAll("[data-rank-num]").forEach((y,k)=>{const S=Number(y.dataset.rankNum||"1"),T=Math.max(S+3,Math.min(b+2,S+6));ge({el:y,from:T,to:S,durationMs:500,delayMs:Math.min(k,10)*40,format:C=>String(Math.max(1,Math.round(C))),scope:"ranking",popOnFinish:S<=3,sound:k===0?"confirmOnly":"none"})}),this.el.querySelectorAll("[data-rank-score]").forEach((y,k)=>{const S=Number(y.dataset.rankScore||"0"),T=y.dataset.scoreType||"time";S>0&&ge({el:y,from:0,to:S,durationMs:500,delayMs:Math.min(k,10)*40,format:C=>T==="kills"?`${H(Math.round(C))}명`:he(C),scope:"ranking",popOnFinish:k===0,sound:k===0?"tickAndConfirm":"none"})})}h&&(Mt("ranking",()=>{h.classList.add("u1-motion-skipped")}),h.addEventListener("pointerdown",b=>{if(!Mi("ranking"))return;const f=b.target;pa("ranking"),(!f||!f.closest("button"))&&b.stopPropagation()},{capture:!0})),this.el.querySelector('[data-action="close"]')?.addEventListener("click",()=>this.callbacks.onClose()),this.el.querySelector('[data-action="switch-local"]')?.addEventListener("click",()=>{this.scope="local",this.isTabCrossFade=!0,this.render()}),this.el.querySelector('[data-action="retry-global"]')?.addEventListener("click",()=>{this.globalQueryKey="",this.globalError="",this.render()}),this.el.querySelector('[data-action="start-play"]')?.addEventListener("click",()=>{this.callbacks.onClose(),this.callbacks.onStartPlay?.()}),this.el.querySelectorAll("[data-scope]").forEach(b=>{b.addEventListener("click",()=>{const f=b.dataset.scope;f&&f!==this.scope&&(this.scope=f,this.isTabCrossFade=!0,this.render())})}),this.el.querySelectorAll("[data-cat]").forEach(b=>{b.addEventListener("click",()=>{const f=b.dataset.cat;f&&f!==this.category&&(this.category=f,this.isTabCrossFade=!0,this.render())})}),this.el.querySelectorAll("[data-stage-filter]").forEach(b=>{b.addEventListener("click",()=>{const f=b.dataset.stageFilter||"all";f!==this.stageFilter&&(this.stageFilter=f,this.isTabCrossFade=!0,this.render())})}),this.el.querySelectorAll("[data-sect-filter]").forEach(b=>{b.addEventListener("click",()=>{const f=b.dataset.sectFilter||"all";f!==this.sectFilter&&(this.sectFilter=f,this.isTabCrossFade=!0,this.render())})})}triggerGlobalFetch(e,t){this.globalLoading=!0,this.globalError="",this.globalQueryKey=t;const a=++this.globalReqSeq,r=e.queryGlobal??e.fetchTop;if(!r){this.globalLoading=!1,this.globalError="잠시 후 다시 시도하시오";return}Promise.resolve(r.call(e,{category:this.category,stageId:this.stageFilter,characterId:this.sectFilter,limit:50})).then(o=>{a!==this.globalReqSeq||!this.openState||(this.globalLoading=!1,Array.isArray(o)?(this.globalEntries=o,this.globalMyEntry=o.find(n=>n.isMe)??null):o&&Array.isArray(o.entries)?(this.globalEntries=o.entries,this.globalMyEntry=o.myEntry??o.entries.find(n=>n.isMe)??null):(this.globalEntries=[],this.globalMyEntry=null),this.isTabCrossFade=!1,this.render())}).catch(()=>{a!==this.globalReqSeq||!this.openState||(this.globalLoading=!1,this.globalError="잠시 후 다시 시도하시오",this.render())})}}class Tn{el;t;callbacks;isOpen=!1;activeTab="history";codexCat="weapons";achieveCat="all";lastSave=null;lastData=null;achievements=ls();constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="41",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",a=>{a.target===this.el&&this.callbacks.onClose()})}open(e,t,a="history"){this.isOpen=!0,this.activeTab=a,this.lastSave=e,this.lastData=t,this.el.style.display="flex",this.render(),this.achievements.length===0&&ja().then(r=>{this.achievements=r,this.isOpen&&this.activeTab==="achievements"&&this.render()})}isOpenModal(){return this.isOpen}close(){this.isOpen&&(this.isOpen=!1,this.el.style.display="none",this.el.innerHTML="")}render(){if(!this.lastSave||!this.lastData)return;const e=this.lastSave,t=this.lastData,a=this.t,r=[["history",a("ui.records.tabHistory")],["codex",a("ui.records.tabCodex")],["achievements",a("ui.records.tabAchieve")],["daily",a("ui.records.tabDaily")]].map(([n,d])=>`<button type="button" class="u1-seg-pill-btn ${this.activeTab===n?"active":""}" data-hub-tab="${n}">${i(d)}</button>`).join("");let o="";this.activeTab==="history"?o=this.renderHistoryBody(e,t):this.activeTab==="codex"?o=this.renderCodexBody(e,t):this.activeTab==="achievements"?o=this.renderAchievementsBody(e,t):o=this.renderDailyBody(e,t),this.el.innerHTML=`
      <div class="u1-sheet-panel u1-hub-sheet">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div class="u1-sheet-title">${i(a("ui.records.title"))}</div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${i(a("ui.common.close"))}">
            ${L("close",18)}
          </button>
        </div>

        <div class="u1-seg-pill u1-seg-4" style="margin:0 16px 10px">${r}</div>

        <div class="u1-sheet-body">${o}</div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${i(a("ui.common.close"))}</span>
          </button>
        </div>
      </div>
    `,Ce(this.el),Xe(this.el),this.el.querySelectorAll('[data-action="close"]').forEach(n=>{n.addEventListener("click",()=>this.callbacks.onClose())}),this.el.querySelectorAll("[data-hub-tab]").forEach(n=>{n.addEventListener("click",()=>{this.activeTab=n.dataset.hubTab,this.activeTab==="achievements"&&this.achievements.length===0&&ja().then(d=>{this.achievements=d,this.isOpen&&this.render()}),this.render()})}),this.el.querySelectorAll("[data-codex-cat]").forEach(n=>{n.addEventListener("click",()=>{this.codexCat=n.dataset.codexCat,this.render()})}),this.el.querySelectorAll("[data-ach-cat]").forEach(n=>{n.addEventListener("click",()=>{this.achieveCat=n.dataset.achCat||"all",this.render()})}),this.el.querySelectorAll("[data-claim-ach]").forEach(n=>{n.addEventListener("click",()=>{const d=n.dataset.claimAch,c=this.achievements.find(p=>p.id===d);if(!c)return;const u=this.callbacks.onClaimAchievement(c);u&&(this.lastSave=u,this.render())})}),this.el.querySelector('[data-action="start-daily"]')?.addEventListener("click",()=>{const n=Nt();this.close(),this.callbacks.onStartDaily(n)}),this.el.querySelector('[data-action="empty-play"]')?.addEventListener("click",()=>{this.close(),this.callbacks.onQuickPlay?.()}),this.el.querySelector('[data-action="open-mastery"]')?.addEventListener("click",()=>{this.close(),this.callbacks.onOpenMastery?.()})}renderHistoryBody(e,t){const a=this.t,r=e.stats.bestSurvivalSec>0?he(e.stats.bestSurvivalSec):"--:--",o=Math.max(0,...Object.values(e.characterMastery).map(c=>c.score)),n=Ye(o,t.meta),d=e.bestRecords.length===0?`
          <div class="u1-empty-card">
            <div class="u1-empty-ico">${L("moon",26)}</div>
            <div class="u1-empty-title">${i(a("ui.records.emptyTitle"))}</div>
            <div class="u1-empty-sub">${i(a("ui.records.emptySub"))}</div>
            ${this.callbacks.onQuickPlay?`<button type="button" class="u1-btn u1-btn-sect u1-compact-btn" style="margin-top:6px" data-action="empty-play">
                     ${L("play",15)}
                     <span>${i(a("ui.records.emptyCta"))}</span>
                   </button>`:""}
          </div>
        `:e.bestRecords.slice(0,10).map(c=>{const u=t.characters[c.characterId]??X[c.characterId],p=u?`${u.sect} ${u.name}`:c.characterId,h=Re(c.stageId),b=c.isDaily?" · 일일":"";return`
                <div class="u1-setting-row">
                  <div style="min-width:0">
                    <div class="u1-setting-name">${i(p)} · ${i(h)}${b}</div>
                    <div class="u1-setting-desc">${he(c.elapsedSec)} · ${i(a("ui.hud.kills"))} ${H(c.kills)} · ${i(a("ui.common.levelPrefix"))} ${c.level}</div>
                  </div>
                  <span class="u1-path-pill ${c.victory?"cleared":""}">${i(c.victory?a("ui.records.victory"):a("ui.records.defeat"))}</span>
                </div>
              `}).join("");return`
      <div class="u1-result-metrics">
        <div class="u1-metric-card">
          <span class="u1-metric-k">${i(a("ui.records.bestSurvival"))}</span>
          <span class="u1-metric-v">${r}</span>
        </div>
        <div class="u1-metric-card">
          <span class="u1-metric-k">${i(a("ui.records.totalKills"))}</span>
          <span class="u1-metric-v">${H(e.stats.totalKills)}</span>
        </div>
        <div class="u1-metric-card">
          <span class="u1-metric-k">${i(a("ui.records.totalClears"))}</span>
          <span class="u1-metric-v">${H(e.stats.totalClears)} / ${H(e.stats.totalRuns)}</span>
        </div>
        <button type="button" class="u1-metric-card u1-metric-btn" data-action="open-mastery">
          <span class="u1-metric-k">${i(a("ui.charSelect.mastery"))} · 보기 ›</span>
          <span class="u1-metric-v">${i(a(n.nameKey)||n.fallbackName)}</span>
        </button>
      </div>

      <div class="u1-section-label">${i(a("ui.records.recentRuns"))}</div>
      ${d}
    `}renderCodexBody(e,t){const a=this.t,r=[["weapons",a("ui.codex.weapons")],["passives",a("ui.codex.passives")],["sect",a("ui.codex.sectSkills")],["evolutions",a("ui.codex.evolutions")],["enemies",a("ui.codex.enemies")]].map(([c,u])=>`<button type="button" class="u1-codex-pill ${this.codexCat===c?"active":""}" data-codex-cat="${c}">${i(u)}</button>`).join("");let o="",n=0,d=0;if(this.codexCat==="sect"){const c=lt(t.characters);d=c.length,o=c.map(u=>{const p=Pe(e,u.id,u);p&&(n+=1);const h=u.sectSkill,b=t.skills[h],f=b?.name||rt[h]||h,x=u.unlock.type==="clearStage"&&u.unlock.stage?`${Re(u.unlock.stage)} 돌파 해금`:a("ui.common.locked"),y=b?.desc||`${u.sect} 문파 고유 절기`;return`
            <div class="u1-codex-card ${p?"":"unseen"}" style="--codex-sect-color:${i(u.color)}">
              <div class="u1-equip-icon ${p?"":"locked-sect"}">${p?$e(b?.icon||h,28):L("lock",15)}</div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                  <span class="u1-equip-name">${i(f)}</span>
                  <div style="display:flex;align-items:center;gap:4px;flex-shrink:0">
                    <span class="u1-codex-sect-tag"><i aria-hidden="true"></i>${i(u.sect)}</span>
                    <span class="u1-path-pill ${p?"cleared":""}">${i(a(p?"ui.codex.unlockedTag":"ui.common.locked"))}</span>
                  </div>
                </div>
                <div class="u1-equip-meta">${i(p?y:x)}</div>
                <div class="u1-codex-power-pill">${i(a("ui.codex.sectPowerLine"))}</div>
              </div>
            </div>
          `}).join("")}else if(this.codexCat==="enemies"){const c=Object.entries(t.enemies);d=c.length,o=c.map(([u,p])=>{const h=e.discoveredEnemies.includes(u);h&&(n+=1);const b=p.tier==="boss"?"마두":p.tier==="elite"?"정예":"무리";return h?`
            <div class="u1-codex-card">
              <div class="u1-equip-icon" style="${p.tier==="boss"?"background:rgba(224,71,66,0.22);color:#ff9b95":""}">${L("skull",16)}</div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                  <span class="u1-equip-name">${i(p.name)}</span>
                  <span class="u1-path-pill">${b}</span>
                </div>
                <div class="u1-equip-meta">체력 ${H(p.hp)} · 공격 ${p.damage} · 이동 ${p.speed}</div>
              </div>
            </div>
          `:`
              <div class="u1-codex-card unseen">
                <div class="u1-equip-icon">${L("lock",15)}</div>
                <div style="min-width:0;flex:1">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                    <span class="u1-equip-name">???</span>
                    <span class="u1-path-pill">${b}</span>
                  </div>
                  <div class="u1-equip-meta">${i(a("ui.codex.unknownEnemy"))}</div>
                </div>
              </div>
            `}).join("")}else{const c=this.codexCat==="weapons"?"weapon":this.codexCat==="passives"?"passive":"evolution",u=Object.entries(t.skills).filter(([,p])=>p.kind===c);d=u.length,o=u.map(([p,h])=>{const b=c==="evolution"&&e.discoveredEvolutions.includes(p)||e.discoveredSkills.includes(p);b&&(n+=1);const f=h.owner?t.characters[h.owner]?.sect??X[h.owner]?.sect??"":"공용";if(!b){const y=a(c==="evolution"?"ui.codex.unknownEvo":"ui.codex.unknownSkill");return`
              <div class="u1-codex-card unseen">
                <div class="u1-equip-icon">${L("lock",15)}</div>
                <div style="min-width:0;flex:1">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                    <span class="u1-equip-name">???</span>
                    <span class="u1-path-pill">${i(f)}</span>
                  </div>
                  <div class="u1-equip-meta">${i(y)}</div>
                </div>
              </div>
            `}const x=h.evolve&&t.skills[h.evolve.into]?`오의: ${t.skills[h.evolve.into].name}`:h.desc||(h.maxLevel?`최대 ${h.maxLevel}성`:"");return`
            <div class="u1-codex-card">
              <div class="u1-equip-icon ${c==="passive"?"passive":""}">${$e(h.icon||p,28)}</div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                  <span class="u1-equip-name">${i(h.name)}</span>
                  <span class="u1-path-pill">${i(f)}</span>
                </div>
                <div class="u1-equip-meta">${i(x)}</div>
              </div>
            </div>
          `}).join("")}return`
      <div class="u1-codex-cats">${r}</div>
      <div class="u1-section-label">${i(a("ui.codex.foundLabel",{found:n,total:d}))}</div>
      <div class="u1-codex-list">${o}</div>
    `}renderAchievementsBody(e,t){const a=this.t,r=this.achievements.map(p=>cs(p,e,t.meta)),o=r.filter(p=>p.completed).length,n=rs.map(p=>`<button type="button" class="u1-codex-pill ${this.achieveCat===p.id?"active":""}" data-ach-cat="${p.id}">${i(p.label)}</button>`).join(""),c=[...this.achieveCat==="all"?r:r.filter(p=>p.def.category===this.achieveCat)].sort((p,h)=>{const b=p.completed&&!p.claimed?0:p.completed?2:1,f=h.completed&&!h.claimed?0:h.completed?2:1;return b-f}),u=c.length===0?'<div class="u1-setting-row" style="justify-content:center;color:var(--text-secondary)">업적 데이터를 불러오는 중...</div>':c.map(p=>{const h=Math.round(p.current/Math.max(1,p.target)*100),b=p.def.reward.type==="gold"&&p.def.reward.amount?`+${H(p.def.reward.amount)}${a("ui.common.silverUnit")}`:p.def.reward.type==="unlockCharacter"&&p.def.reward.id?`${t.characters[p.def.reward.id]?.sect??p.def.reward.id} 해금`:"";let f=`<span class="u1-path-pill u1-ach-prog-pill u1-tabular-num">${H(p.current)}/${H(p.target)}</span>`;return p.completed&&!p.claimed?f=`<button type="button" class="u1-claim-btn u1-tabular-num" data-claim-ach="${i(p.def.id)}">${i(a("ui.achieve.claimBtn"))}${b?` ${i(b)}`:""}</button>`:p.claimed&&(f=`<span class="u1-path-pill cleared u1-ach-prog-pill">${i(a("ui.achieve.claimed"))}</span>`),`
                <div class="u1-ach-card ${p.completed?"done":""}">
                  <div class="u1-ach-head-grid">
                    <div class="u1-ach-copy">
                      <div class="u1-setting-name">${i(p.def.name)}</div>
                      <div class="u1-setting-desc">${i(p.def.desc)}${b&&!p.completed?` · 보상 ${i(b)}`:""}</div>
                    </div>
                    <div class="u1-ach-right">${f}</div>
                  </div>
                  <div class="u1-dmg-track" style="margin-top:8px">
                    <div class="u1-dmg-fill" style="width:${h}%;${p.completed?"background:var(--accent-jade)":""}"></div>
                  </div>
                </div>
              `}).join("");return`
      <div class="u1-codex-cats">${n}</div>
      <div class="u1-section-label">${i(a("ui.achieve.progress",{done:o,total:r.length}))}</div>
      <div class="u1-codex-list">${u}</div>
    `}renderDailyBody(e,t){const a=this.t,r=Nt(),o=t.characters[r.characterId]??X[r.characterId]??X.huashan,n=Re(r.stageId),d=e.dailyRecords[r.dateKey],c=me(r.characterId,o.color,o.secondaryColor,"avatar",o.name),u=d?`${he(d.bestTimeSec)} · ${a("ui.hud.kills")} ${H(d.bestKills)} (${d.attempts}회 도전)`:a("ui.daily.notTried");return`
      <div class="u1-daily-hero-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px">
          <span class="u1-path-pill" style="background:rgba(224,71,66,0.22);color:#ffb4ae">${i(r.dateKey)}</span>
          <span class="u1-path-pill">${i(a("ui.daily.seedLabel"))} #${r.seed}</span>
        </div>

        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
          <div style="width:52px;height:52px;flex-shrink:0">${c}</div>
          <div style="min-width:0">
            <div style="font-size:17px;font-weight:800;color:#fff">${i(n)}</div>
            <div style="font-size:12px;font-weight:600;color:var(--text-secondary)">${i(o.sect)} ${i(o.name)} · 은자 보상 +${r.silverBonusPct}%</div>
          </div>
          ${d?.cleared?`<span class="u1-path-pill cleared">${i(a("ui.daily.clearedTag"))}</span>`:""}
        </div>

        <div class="u1-daily-rule-box">
          <div style="font-size:11px;font-weight:700;color:var(--accent-silver)">${i(a("ui.daily.ruleLabel"))}</div>
          <div style="font-size:15px;font-weight:800;color:#fff;margin-top:2px">${i(r.ruleTitle)}</div>
          <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;line-height:1.4">${i(r.ruleDesc)}</div>
        </div>

        <div class="u1-setting-row" style="margin-top:10px;margin-bottom:12px">
          <span class="u1-setting-desc" style="margin:0">${i(a("ui.daily.bestToday"))}</span>
          <span class="u1-setting-name" style="font-size:13px">${i(u)}</span>
        </div>

        <button type="button" class="u1-btn u1-btn-cta" style="width:100%" data-action="start-daily">
          ${L("play",18)}
          <span>${i(a("ui.daily.startBtn"))}</span>
        </button>
      </div>
    `}}let Bt=null,ni=null;function An(s,e,t){const a=k=>{const S=k.stats.maxHp??100,T=Math.max(.5,k.stats.damageTakenMult??1),C=k.stats.armor??0,E=k.stats.regen??0,$=k.stats.stillDamagePenalty??0;return S/T+C*16+E*38-$*35},r=k=>{const S=t[k.startSkill],T=Number(S?.base?.damage??12),C=Math.max(.2,Number(S?.base?.cooldown??1)),E=Math.max(1,Number(S?.base?.count??1)),$=T*E/C,v=k.stats.critChance??.05,w=1/Math.max(.5,k.stats.cooldown??1),R=k.stats.might??1,P=k.stats.eliteDamageMult??1,G=k.stats.summonDurationMult??1;return $*R*w*(1+v*.9)*(.7+.3*P)*(.8+.2*G)},o=k=>k.stats.moveSpeed??3.2,n=(k,S,T,C,E)=>{if(T<=S+.001)return Math.round((C+E)/2);const $=Math.max(0,Math.min(1,(k-S)/(T-S)));return Math.round(C+$*(E-C))},d=e.map(a),c=e.map(r),u=e.map(o),p=Math.min(70,...d),h=Math.max(162,...d),b=Math.min(...c),f=Math.max(...c),x=Math.min(2.9,...u),y=Math.max(3.6,...u);return{attack:n(r(s),b,f,42,96),survive:n(a(s),p,h,24,96),mobility:n(o(s),x,y,40,96)}}function Rn(s,e,t,a,r,o,n){const d=lt(t.characters),c=Math.max(0,d.findIndex(q=>q.id===a)),u=d[c]??d[0],p=Pe(e,u.id,u),h=_t()?d.length:d.filter(q=>Pe(e,q.id,q)).length,b=e.characterMastery[u.id],f=Ye(b?.score??0,t.meta),x=o(f.nameKey)||f.fallbackName,y=q=>t.skills[q]?.name||rt[q]||q,k=aa(u.id,u.startSkill,t),S=aa(u.id,u.sectSkill,t),T=aa(u.id,u.ultimate,t),C=An(u,d,t.skills),E=jt(),$=r!==0&&Bt!==null&&ni!==u.id,v=$&&Bt?{...Bt}:{attack:0,survive:0,mobility:0},w={attack:$?C.attack-v.attack:0,survive:$?C.survive-v.survive:0,mobility:$?C.mobility-v.mobility:0};Bt={...C},ni=u.id;const R=q=>!$||q===0?'<span class="u1-stat-delta empty" aria-hidden="true"></span>':`<span class="u1-stat-delta ${q>0?"up":"down"}" aria-hidden="true">${q>0?"▲":"▼"}</span>`,P=Math.round(u.stats.maxHp??100),G=u.unlock.type==="default"?o("ui.charSelect.unlockDefault"):u.unlock.type==="clearStage"&&u.unlock.stage?o("ui.charSelect.unlockStage",{stage:Re(u.unlock.stage)}):o("ui.common.locked"),I=u.color,j=et(I,.42),W=ot(I),Z=r>0?"slide-from-right":r<0?"slide-from-left":"",J=d.map((q,_)=>{const ee=_===c,F=Pe(e,q.id,q);return`<button type="button" class="u1-dot-btn ${ee?"active":""} ${F?"":"locked"}" data-char-id="${i(q.id)}" aria-label="${i(q.sect)}"></button>`}).join("");s.innerHTML=`
    <div
      class="u1-screen u1-char-fullbleed-screen"
      style="--sect-color:${i(I)};--sect-glow:${j};--sect-contrast:${W}"
    >
      <!-- Full-bleed top ~62% hero portrait with seamless dark fade into info card -->
      <div class="u1-char-hero-layer ${Z}" data-ref="swipeZone">
        ${me(u.id,I,u.secondaryColor,"fullbleed",`${u.sect} ${u.name}`,!p)}
        <div class="u1-char-hero-sect-wash"></div>
        <div class="u1-char-hero-fade"></div>
        ${p?"":`
              <div class="u1-char-silhouette-badge">
                <div class="u1-char-lock-circle">${L("lock",26)}</div>
                <div class="u1-char-lock-caption">${i(G)}</div>
              </div>
            `}
      </div>

      <!-- Floating Top Navigation (QA-020: single-line title, no '1 / 10' overlapping portrait head!) -->
      <header class="u1-topbar u1-char-topbar">
        <button type="button" class="u1-icon-circle-btn u1-char-top-btn" data-action="back" aria-label="${i(o("ui.common.back"))}">
          ${L("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${i(o("ui.charSelect.heading"))}</div>
        </div>
        <span class="u1-silver-chip u1-char-top-btn">해금 ${h}/${d.length}</span>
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
        <section class="u1-char-info-sheet ${Z}">
          <div class="u1-char-head-row">
            <div style="min-width:0;flex:1 1 auto">
              <div class="u1-char-sect-big">${i(u.sect)}</div>
              <div class="u1-char-subname">${i(u.title??"")} ${i(u.name)} · ${i(u.weaponName??"")} · 체력 ${P}</div>
            </div>
            <div class="u1-char-meta-right">
              <button type="button" class="u1-rank-pill u1-rank-pill-btn" data-action="mastery" aria-label="문파 경지 보기">
                ${i(x)} · 경지 ›
              </button>
              <span class="u1-diff-stars" aria-label="${i(o("ui.charSelect.difficulty"))}">${la(u.difficulty??1,3)}</span>
            </div>
          </div>

          <div class="u1-char-playstyle-line">${i(u.playstyle??"")}</div>

          <div class="u1-stat-bars ${E.reduceMotion?"reduced":""}">
            <div class="u1-stat-bar-row" style="--bar-delay:0ms">
              <span>${i(o("ui.charSelect.statAttack"))}</span>
              <div class="u1-stat-bar-track"><div class="u1-stat-bar-fill u1-bar-glow" data-stat-bar="attack" data-from="${v.attack}" data-to="${C.attack}" style="width:${v.attack}%"></div></div>
              <span class="u1-stat-bar-val-wrap"><span class="u1-stat-bar-val u1-tabular-num" data-stat-num="attack">${v.attack}</span>${R(w.attack)}</span>
            </div>
            <div class="u1-stat-bar-row" style="--bar-delay:60ms">
              <span>${i(o("ui.charSelect.statSurvive"))}</span>
              <div class="u1-stat-bar-track"><div class="u1-stat-bar-fill u1-bar-glow" data-stat-bar="survive" data-from="${v.survive}" data-to="${C.survive}" style="width:${v.survive}%"></div></div>
              <span class="u1-stat-bar-val-wrap"><span class="u1-stat-bar-val u1-tabular-num" data-stat-num="survive">${v.survive}</span>${R(w.survive)}</span>
            </div>
            <div class="u1-stat-bar-row" style="--bar-delay:120ms">
              <span>${i(o("ui.charSelect.statMobility"))}</span>
              <div class="u1-stat-bar-track"><div class="u1-stat-bar-fill u1-bar-glow" data-stat-bar="mobility" data-from="${v.mobility}" data-to="${C.mobility}" style="width:${v.mobility}%"></div></div>
              <span class="u1-stat-bar-val-wrap"><span class="u1-stat-bar-val u1-tabular-num" data-stat-num="mobility">${v.mobility}</span>${R(w.mobility)}</span>
            </div>
          </div>

          <div class="u1-kit-inline">
            <span class="u1-kit-chip own-sect">${i(o("ui.charSelect.startSkill"))}<strong>${i(y(u.startSkill))}</strong><em class="u1-kit-pwr-tag u1-tabular-num">${k.totalPct}%</em></span>
            <span class="u1-kit-chip own-sect">${i(o("ui.charSelect.sectSkill"))}<strong>${i(y(u.sectSkill))}</strong><em class="u1-kit-pwr-tag u1-tabular-num">${S.totalPct}%</em></span>
            <span class="u1-kit-chip own-sect">${i(o("ui.charSelect.ultimate"))}<strong>${i(y(u.ultimate))}</strong><em class="u1-kit-pwr-tag u1-tabular-num">${T.totalPct}%</em></span>
          </div>
          <div class="u1-char-sect-bonus-line">
            <span>본문 시작 무공·오의·절초·절기 <strong>위력 ${k.totalPct}% (본문 +${k.bonusPct}%)</strong> · 타문·공용 100%</span>
            <button type="button" class="u1-pwr-qbtn" data-action="open-power-help" aria-label="위력 보는 법 도움말">?</button>
          </div>
        </section>

        <div class="u1-dots-row" role="tablist" aria-label="문파 목록">
          ${J}
          <span class="u1-dots-index" aria-live="polite">${c+1}/${d.length}</span>
        </div>

        <footer class="u1-char-cta-bar">
          <button
            type="button"
            class="u1-btn u1-btn-glass u1-char-stage-btn"
            data-action="stage-pick"
            ${p?"":"disabled"}
          >
            <span class="u1-char-stage-label">${i(Re(e.selectedStageId).replace(/^\d+장\s*/,""))}</span>
            <span class="u1-char-stage-sub">${i(o(`ui.stageSelect.diff.${e.selectedDifficultyId}`))} · 변경</span>
          </button>
          <button
            type="button"
            class="u1-btn u1-btn-sect u1-grow"
            data-action="confirm"
            ${p?"":"disabled"}
          >
            ${p?L("play",18):L("lock",16)}
            <span>${i(o(p?"ui.charSelect.nextCompanion":"ui.charSelect.lockedBtn"))}</span>
          </button>
        </footer>
      </div>
    </div>
  `,Ce(s),ie("charselect");const le=E.reduceMotion?150:500,ce=["attack","survive","mobility"];window.requestAnimationFrame(()=>{ce.forEach((q,_)=>{const ee=s.querySelector(`[data-stat-bar="${q}"]`),F=s.querySelector(`[data-stat-num="${q}"]`),B=v[q],m=C[q],N=E.reduceMotion?0:_*60;ee&&(ee.style.transitionDelay=`${N}ms`,ee.style.width=`${m}%`),F&&(B===m?F.textContent=String(m):window.setTimeout(()=>{F.isConnected&&ge({el:F,from:B,to:m,durationMs:le,format:K=>String(Math.round(K)),scope:"charselect",popOnFinish:!1,sound:"none"})},N))})});const ae=q=>{const _=(c+q+d.length)%d.length;n.onSelectCharacter(d[_].id,q)};s.querySelector('[data-action="prev"]')?.addEventListener("click",()=>ae(-1)),s.querySelector('[data-action="next"]')?.addEventListener("click",()=>ae(1)),s.querySelector('[data-action="back"]')?.addEventListener("click",n.onBack),s.querySelector('[data-action="mastery"]')?.addEventListener("click",()=>{n.onOpenMastery(u.id)}),s.querySelector('[data-action="open-power-help"]')?.addEventListener("click",q=>{q.stopPropagation(),n.onOpenPowerHelp?.()}),s.querySelector('[data-action="stage-pick"]')?.addEventListener("click",()=>{p&&n.onConfirm(u.id)}),s.querySelector('[data-action="confirm"]')?.addEventListener("click",()=>{p&&n.onQuickStart(u.id)}),s.querySelectorAll("[data-char-id]").forEach(q=>{q.addEventListener("click",()=>{const _=q.dataset.charId;if(!_||_===u.id)return;const F=d.findIndex(B=>B.id===_)>=c?1:-1;n.onSelectCharacter(_,F)})});const se=q=>{if(!q)return;let _=null;q.addEventListener("pointerdown",ee=>{ee.target?.closest("button")||(_=ee.clientX)}),q.addEventListener("pointerup",ee=>{if(_===null)return;const F=ee.clientX-_;_=null,Math.abs(F)>=40&&ae(F<0?1:-1)})};se(s.querySelector('[data-ref="swipeZone"]')),se(s.querySelector('[data-ref="swipeLower"]'))}function In(s,e,t,a,r){const o=a.characters[s.characterId]??X[s.characterId]??X.huashan,n=Me.find(E=>E.id===s.stageId)??Me[0],d=Ma(s.stageId,a.stages,a.enemies),c=[];if(e&&e.newlyUnlockedStages.length>0){const E=e.newlyUnlockedStages.map($=>Re($)).join(", ");c.push(`${E} 해금`)}if(e&&e.newlyUnlockedCharacters.length>0){const E=e.newlyUnlockedCharacters.map($=>a.characters[$]?.sect??X[$]?.sect??$).join(", ");c.push(`새 문파 ${E}`)}if(e&&e.rankedUp){const E=r(`meta.rank.${e.newRankId}`),$=o.masteryTraits?.[e.newRankId];c.push($?.name?`${E} 돌파 (${$.name})`:`${E} 경지 돌파`)}e&&e.newlyUnlockedCostume2.length>0&&c.push("문파 복장 2번"),s.victory&&c.length===0&&c.push(`${n.order}장 수호 완료`),e?.isNewBestTime&&c.length===0&&c.push(`최고 생존 ${he(s.elapsedSec)}`);const u=ya(a.meta),p=[];let h=null;for(const E of u){const $=ka(t,E.id),v=ui(E,$);if(v!==null)if(t.silver>=v)p.push({name:E.name,cost:v});else{const w=v-t.silver;(!h||w<h.diff)&&(h={name:E.name,diff:w})}}p.sort((E,$)=>E.cost-$.cost);let b="";if(p.length>0){const E=p[0],$=p.length===1?`${E.name} 강화 가능 (보유 ${H(t.silver)}냥)`:`${E.name} 등 ${p.length}종 강화 가능 (보유 ${H(t.silver)}냥)`;b=`
      <button type="button" class="u1-next-row actionable" data-action="training">
        <span class="u1-next-badge ready">${i(r("ui.result.nextTrainReady"))}</span>
        <span class="u1-next-text">${i($)}</span>
        <span class="u1-next-cta">${i(r("ui.result.goTrainingShort"))}</span>
      </button>
    `}else h&&(b=`
      <div class="u1-next-row">
        <span class="u1-next-badge muted">${i(r("ui.result.nextTrainWait"))}</span>
        <span class="u1-next-text">${i(`${h.name}까지 ${H(h.diff)}냥 남음`)}</span>
      </div>
    `);let f="";const x=t.clearedStages[s.stageId],y=Ni[s.stageId],k=y?a.characters[y]?.sect??X[y]?.sect??"":"",S=n.order<11?n.order+1:null;if(!s.victory&&!x?.cleared){const E=S?k?`${S}장·${k} 해금`:`${S}장 해금`:`${n.order}장 수호 완료`,$=d.find(R=>R.atSec>s.elapsedSec+1),w=d[d.length-1]?.name||n.bossName;if(!$)f=`${w} 격파 시 ${E}`;else{const R=Math.max(1,Math.round($.atSec-s.elapsedSec)),P=ws(R);$.kind==="midboss"?f=`${$.ordinal===1?"첫 소두목":"둘째 소두목"}(${$.name})까지 ${P} 남았었다`:f=`마두 ${$.name}까지 ${P} 남았었다 (${E})`}}else{const E=S?Me.find(J=>J.order===S):null,$=E&&!t.clearedStages[E.id]?.cleared,v=wa(a.meta),R=t.characterMastery[s.characterId]?.score??0,P=Ye(R,a.meta),G=v.findIndex(J=>J.id===P.id),I=G>=0&&G<v.length-1?v[G+1]:null,j=x?.clearedDifficulties??[],W=Nt(),Z=!!t.dailyRecords[W.dateKey]?.cleared;if($&&E)f=`${E.order}장 ${E.name} 도전하기 (장 고르기에서 선택)`;else if(I&&I.reqScore-R<=800){const J=r(I.nameKey)||I.fallbackName;f=`${o.sect} ${J} 경지까지 ${H(Math.max(1,I.reqScore-R))}점 남음`}else if(!j.includes("master"))f=`${n.order}장 고수 난이도 도전 (은자 ×1.4)`;else if(!Z)f=`오늘의 일일 도전(${W.ruleTitle}) 완료 (+${W.silverBonusPct}% 은자)`;else if(I){const J=r(I.nameKey)||I.fallbackName;f=`${o.sect} ${J} 경지 돌파 도전`}else f=`${n.order}장 생사 난이도 완주 도전 (은자 ×2.0)`}const T=c.length>0?`
        <div class="u1-next-row unlocked">
          <span class="u1-next-badge unlock">${i(r("ui.result.nextUnlockedLabel"))}</span>
          <span class="u1-next-text">${i(c.join(" · "))}</span>
        </div>
      `:"",C=`
    <div class="u1-next-row goal">
      <span class="u1-next-badge goal">${i(r("ui.result.nextGoalLabel"))}</span>
      <span class="u1-next-text">${i(f)}</span>
    </div>
  `;return{html:`
      <section class="u1-next-steps-card" aria-label="${i(r("ui.result.nextStepsTitle"))}">
        <div class="u1-next-steps-title">${i(r("ui.result.nextStepsTitle"))}</div>
        ${T}
        ${b}
        ${C}
      </section>
    `,affordableCount:p.length}}function Bn(s,e,t,a){const r=wa(t.meta),n=s.characterMastery[e]?.score??0,d=Ye(n,t.meta),c=r.findIndex(S=>S.id===d.id),u=c>=0&&c<r.length-1?r[c+1]:null,p=a(d.nameKey)||d.fallbackName;let h=100,b=a("ui.result.masteryMax",{cur:p}),f=`${H(n)}점`;if(u){const S=Math.max(1,u.reqScore-d.reqScore);h=Math.max(0,Math.min(100,Math.round((n-d.reqScore)/S*100)));const T=a(u.nameKey)||u.fallbackName;b=a("ui.result.masteryNext",{cur:p,next:T}),f=`${H(n)} / ${H(u.reqScore)}점`}const x=lt(t.characters),y=x.find(S=>!Pe(s,S.id));let k="";if(y){const S=y.unlock.type==="clearStage"&&y.unlock.stage?a("ui.charSelect.unlockStage",{stage:Re(y.unlock.stage)}):a("ui.common.locked"),T=s.unlockedCharacters.length,C=Math.round(T/Math.max(1,x.length)*100);k=`
      <div class="u1-unlock-row">
        <div class="u1-unlock-row-head">
          <span>${i(a("ui.result.nextSectUnlock",{sect:y.sect}))}</span>
          <span class="u1-unlock-meta">${T} / ${x.length} 문파</span>
        </div>
        <div class="u1-unlock-track">
          <div class="u1-unlock-fill sect" style="width:${C}%"></div>
        </div>
        <div class="u1-unlock-hint">${i(S)}</div>
      </div>
    `}return`
    <section class="u1-unlock-card">
      <div class="u1-unlock-card-title">${i(a("ui.result.unlockProgressTitle"))}</div>
      <div class="u1-unlock-row">
        <div class="u1-unlock-row-head">
          <span>${i(b)}</span>
          <span class="u1-unlock-meta">${i(f)} (${h}%)</span>
        </div>
        <div class="u1-unlock-track">
          <div class="u1-unlock-fill" style="width:${h}%"></div>
        </div>
      </div>
      ${k}
    </section>
  `}function Dn(s,e,t,a,r,o,n,d,c){ie("result");const u=jt(),p=r.characters[e.characterId]??X[e.characterId]??X.huashan,h=Re(e.stageId),b=o(`ui.stageSelect.diff.${e.difficultyId}`),f=d||a.profile?.nickname||"",x=as(a,f,{characterId:e.characterId,stageId:e.stageId,victory:e.victory,elapsedSec:e.elapsedSec,kills:e.kills}),y=!!(t?.isNewBestTime||t?.isNewBestKills||x.isNewPersonalBest),k=`story.${e.stageId}.outro`,S=o(k),T=e.victory&&S!==k?S:"",C=e.damageBreakdown.reduce((z,Q)=>z+Math.max(0,Q.totalDamage),0),E=[...e.damageBreakdown].sort((z,Q)=>Q.totalDamage-z.totalDamage),$=Math.max(1,E[0]?.totalDamage??1),v=E[0]??null,w=v&&C>0?Math.round(v.totalDamage/C*100):0,R=E.map((z,Q)=>{const pe=C>0?Math.round(z.totalDamage/C*100):0,Ee=Math.max(5,Math.round(z.totalDamage/$*100)),pt=z.evolved?`<span class="u1-path-pill" style="background:rgba(255,126,84,0.22);color:#ffb89c">${i(o("ui.levelup.badgeAwaken"))}</span>`:z.kind==="ultimate"?`<span class="u1-path-pill" style="background:rgba(224,71,66,0.22);color:#ffb4ae">${i(o("ui.hud.ultimate"))}</span>`:`<span style="font-size:11px;color:var(--text-muted)">${z.level}${i(o("ui.common.starSuffix"))}</span>`;return`
        <div class="u1-dmg-row ${Q===0?"top-skill":""}">
          <div class="u1-equip-icon">${$e(z.icon,24)}</div>
          <div style="min-width:0">
            <div style="display:flex;align-items:center;gap:6px">
              <span style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${i(z.name)}</span>
              ${pt}
            </div>
            <div class="u1-dmg-track">
              <div class="u1-dmg-fill" data-dmg-bar-pct="${Ee}" style="width:${u.reduceMotion?Ee:0}%"></div>
            </div>
          </div>
          <div class="u1-dmg-right">
            <div class="u1-tabular-num" data-dmg-val="${Math.round(z.totalDamage)}">${We(z.totalDamage)}</div>
            <div class="u1-dmg-sub">${pe}% · 초당 ${We(z.dps)}</div>
          </div>
        </div>
      `}).join(""),P=[];if(t?.isNewBestTime&&P.push(o("ui.result.newRecordTime")),t?.isNewBestKills&&P.push(o("ui.result.newRecordKills")),t&&t.newlyUnlockedStages.length>0){const z=t.newlyUnlockedStages.map(Q=>Re(Q)).join(", ");P.push(`새 장 해금: ${z}`)}if(t&&t.newlyUnlockedCharacters.length>0){const z=t.newlyUnlockedCharacters.map(Q=>r.characters[Q]?.sect??X[Q]?.sect??Q).join(", ");P.push(o("ui.result.newUnlockBanner",{names:z}))}if(t&&t.newlyUnlockedCostume2.length>0&&P.push(o("ui.result.costumeUnlockBanner")),t&&t.rankedUp){const z=o(`meta.rank.${t.newRankId}`);P.push(o("ui.result.rankUpBanner",{rank:z}));const Q=p.masteryTraits?.[t.newRankId];Q?.name&&P.push(o("ui.result.traitUnlockBanner",{name:Q.name,desc:Q.desc??""}))}const G=P.length>0?`<div class="u1-result-celebrate">${P.map(z=>`<div class="u1-celebrate-line">✦ ${i(z)}</div>`).join("")}</div>`:"",I=me(e.characterId,p.color,p.secondaryColor,"avatar",p.name),j=wi(r.meta),W=e.companionId??null,Z=W?r.characters[W]??X[W]??null:null;let J="";if(Z&&W){const z=ca({...Z,id:W},r),Q=me(W,Z.color,Z.secondaryColor,"avatar",Z.name);J=`
      <div class="u1-result-mode-badge ally" style="--ally-color:${i(Z.color)}">
        <span class="u1-result-mode-avatar">${Q}</span>
        <span class="u1-result-mode-pill">${i(o("ui.result.modeCompanion"))}</span>
        <strong class="u1-result-mode-name">${i(Z.sect)} ${i(Z.name)}</strong>
        <span class="u1-result-mode-meta">${i(z.skillName)} · ${j.intervalMin}분마다 합격기</span>
      </div>
    `}else J=`
      <div class="u1-result-mode-badge solo">
        <span class="u1-result-mode-pill solo">${i(o("ui.result.modeSolo"))}</span>
        <span class="u1-result-mode-meta">은자 +${j.silverPct}% · 경험 +${j.xpPct}% · 절초 충전 +${j.ultPct}%</span>
      </div>
    `;const le=[];x.fastestClearRank!==null&&le.push(`장 최단 돌파 ${x.fastestClearRank}위`),x.bestTimeRank!==null&&le.push(`최고 생존 ${x.bestTimeRank}위`),x.mostKillsRank!==null&&le.push(`최다 처치 ${x.mostKillsRank}위`);const ce=y||le.length>0?`
      <div class="u1-result-rank-card u1-res-stagger ${y?"is-best":""}" style="--u1-stagger-i:1">
        ${y?`<div class="u1-result-pb-banner ${u.reduceMotion?"":"has-sheen"}">${L("trophy",15)}<span>${i(o("ui.result.personalBestBanner"))}</span></div>`:""}
        <div class="u1-result-rank-row">
          <div class="u1-result-rank-info">
            <span class="u1-result-rank-label">${i(o("ui.result.localRankLabel"))}</span>
            <strong class="u1-result-rank-values">${le.length>0?le.map(z=>`<span class="u1-nowrap-seg">${i(z)}</span>`).join('<span class="u1-seg-dot" aria-hidden="true">·</span>'):`<span class="u1-nowrap-seg">${i(`총 ${x.totalLocalRuns}판 기록`)}</span>`}</strong>
          </div>
          ${n.onRanking?`<button type="button" class="u1-btn u1-btn-glass u1-result-rank-btn" data-action="ranking">${L("trophy",13)}<span>${i(o("ui.ranking.title"))}</span></button>`:""}
        </div>
      </div>
    `:"",ae=!e.victory&&c&&Number.isFinite(c.hpPct)&&c.hpPct>0&&c.hpPct<100,se=ae?Math.max(1,Math.min(99,Math.round(c.hpPct))):0,q=ae?`
      <div class="u1-boss-closecall u1-res-stagger" style="--u1-stagger-i:1" role="status">
        <div class="u1-boss-closecall-head">
          <span class="u1-boss-closecall-name">${i(c.name)} 남은 체력</span>
          <strong class="u1-boss-closecall-pct u1-tabular-num" data-ref="bossClosePct">아깝다 ${se}%</strong>
        </div>
        <div class="u1-boss-closecall-track">
          <div class="u1-boss-closecall-fill" data-ref="bossCloseFill" style="width:${u.reduceMotion?se:100}%"></div>
        </div>
      </div>
    `:"",_=Math.max(0,Math.round(e.silverEarned)),ee=!W&&j.silverPct>0?j.silverPct:0,F=ee>0&&_>0?Math.max(1,Math.round(_/(1+ee/100))):_,B=ee>0&&_>0?`<em class="u1-silver-bonus-chip" data-ref="silverBonusChip">+${ee}%</em>`:"",m=Math.max(0,Math.round(t?.masteryGained??0)),N=m>0?`<span class="u1-metric-sub-xp u1-tabular-num" data-ref="metricMasteryGain">+${H(m)} 숙련</span>`:"",K=e.victory?"승":"패",O=`<div class="u1-result-stamp ${e.victory?"win":"lose"}" aria-hidden="true">${K}</div>`,ke=e.victory?"":'<div class="u1-ink-splatter-bg" aria-hidden="true"></div>',V=Math.max(0,Math.floor(e.maxCombo??0)),ne=Math.max(0,Math.round(e.damageTaken??0)),fe=In(e,t,a,r,o),ve=Bn(a,e.characterId,r,o);s.innerHTML=`
    <div class="u1-screen u1-modern-bg u1-result-screen ${e.victory?"victory":"defeat"} ${u.reduceMotion?"u1-motion-reduced":""}" data-ref="resultRoot">
      <div class="u1-result-rays" aria-hidden="true"></div>
      ${ke}

      <header class="u1-result-hero u1-res-stagger" style="--u1-stagger-i:0">
        ${O}
        <span class="u1-result-tag">${i(h)} · ${i(b)}${f?` · ${i(f)}`:""}</span>
        <div class="u1-result-head-flex">
          <div class="u1-result-avatar-wrap">${I}</div>
          <div style="text-align:left;min-width:0">
            <h2 class="u1-result-title">${i(e.victory?o("ui.result.victoryTitle"):o("ui.result.defeatTitle"))}</h2>
            <div class="u1-result-sub">${i(`${p.sect} ${p.name} · `)}${i(e.victory?o("ui.result.victorySub"):o("ui.result.defeatSub"))}</div>
          </div>
        </div>
        ${J}
        ${T?`<p class="u1-result-outro">“${i(T)}”</p>`:""}
      </header>

      <div class="u1-scroll-body">
        ${q}
        ${ce}
        ${G}

        <div class="u1-result-metrics u1-res-stagger" style="--u1-stagger-i:2">
          <div class="u1-metric-card ${t?.isNewBestTime?"new-record":""}">
            <span class="u1-metric-k">${i(o("ui.result.survivalTime"))}${t?.isNewBestTime?' <em class="u1-new-rec-chip">신기록!</em>':""}</span>
            <span class="u1-metric-v u1-tabular-num" data-ref="metricTime">${he(e.elapsedSec)}</span>
          </div>
          <div class="u1-metric-card ${t?.isNewBestKills?"new-record":""}">
            <span class="u1-metric-k">${i(o("ui.result.kills"))}${t?.isNewBestKills?' <em class="u1-new-rec-chip">신기록!</em>':""}</span>
            <span class="u1-metric-v u1-tabular-num" data-ref="metricKills">${H(e.kills)}</span>
          </div>
          <div class="u1-metric-card u1-silver-wallet-card" data-ref="silverWalletCard">
            <span class="u1-metric-k">${i(o("ui.result.silver"))} ${B}</span>
            <span class="u1-metric-v silver u1-tabular-num" data-ref="metricSilver">+${H(_)}${i(o("ui.common.silverUnit"))}</span>
          </div>
          <div class="u1-metric-card">
            <span class="u1-metric-k">${i(o("ui.result.levelReached"))}</span>
            <span class="u1-metric-v u1-tabular-num" data-ref="metricLevel">${i(o("ui.common.levelPrefix"))} ${e.level}</span>
            ${N}
          </div>
        </div>

        <div class="u1-res-stagger" style="--u1-stagger-i:3">${fe.html}</div>

        <!-- U1_5 Run Summary Card: Top Skill / Max Combo / Damage Taken -->
        <section class="u1-summary-strip u1-res-stagger" style="--u1-stagger-i:4" aria-label="${i(o("ui.result.summaryTitle"))}">
          <div class="u1-summary-cell">
            <span class="u1-summary-k">${i(o("ui.result.bestSkill"))}</span>
            <span class="u1-summary-v">${v?i(v.name):"-"}</span>
            <span class="u1-summary-sub">${v?`${w}%`:""}</span>
          </div>
          <div class="u1-summary-cell">
            <span class="u1-summary-k">${i(o("ui.result.maxCombo"))}</span>
            <span class="u1-summary-v u1-tabular-num" data-ref="metricCombo">${H(V)}</span>
            <span class="u1-summary-sub">${i(o("ui.hud.comboUnit"))}</span>
          </div>
          <div class="u1-summary-cell">
            <span class="u1-summary-k">${i(o("ui.result.damageTaken"))}</span>
            <span class="u1-summary-v u1-tabular-num" data-ref="metricDmgTaken">${H(ne)}</span>
            <span class="u1-summary-sub">체력</span>
          </div>
        </section>

        <div class="u1-res-stagger" style="--u1-stagger-i:5">${ve}</div>

        <section class="u1-dmg-card u1-res-stagger" style="--u1-stagger-i:6">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <span style="font-size:13px;font-weight:800;color:#fff">${i(o("ui.result.damageTableTitle"))}</span>
            <span class="u1-tabular-num" data-ref="metricTotalDmg" style="font-size:11px;font-weight:700;color:var(--text-muted)">총 ${We(C)}</span>
          </div>
          ${R}
        </section>
      </div>

      <footer class="u1-sticky-bottom u1-result-cta-stack u1-res-stagger" style="--u1-stagger-i:7">
        <button type="button" class="u1-btn u1-btn-cta u1-result-primary-cta" data-action="retry">
          ${L("play",20)}
          <span>${i(o("ui.result.oneMore"))}</span>
        </button>
        <div class="u1-result-secondary-row">
          <button type="button" class="u1-btn u1-btn-glass" data-action="training" style="position:relative">
            ${L("training",16)}
            <span>${i(o("ui.result.goTraining"))}</span>
            ${fe.affordableCount>0?'<span class="u1-btn-badge-dot" aria-label="강화 가능"></span>':""}
          </button>
          <button type="button" class="u1-btn u1-btn-glass" data-action="title">
            <span>${i(o("ui.result.goTitle"))}</span>
          </button>
        </div>
      </footer>
    </div>
  `,Ce(s),Xe(s);const oe=s.querySelector('[data-ref="resultRoot"]'),ye=s.querySelector('[data-ref="metricTime"]'),De=s.querySelector('[data-ref="metricKills"]'),ct=s.querySelector('[data-ref="metricSilver"]'),ze=s.querySelector('[data-ref="silverWalletCard"]'),_e=s.querySelector('[data-ref="silverBonusChip"]'),dt=s.querySelector('[data-ref="metricLevel"]'),ut=s.querySelector('[data-ref="metricMasteryGain"]'),Et=s.querySelector('[data-ref="metricCombo"]'),de=s.querySelector('[data-ref="metricDmgTaken"]'),Ne=s.querySelector('[data-ref="metricTotalDmg"]'),qe=s.querySelector('[data-ref="bossCloseFill"]'),Te=s.querySelector('[data-ref="bossClosePct"]'),ue=o("ui.common.silverUnit"),tt=o("ui.common.levelPrefix");ye&&e.elapsedSec>0&&ge({el:ye,from:0,to:e.elapsedSec,durationMs:920,delayMs:180,format:z=>he(z),scope:"result",sound:"tickAndConfirm"}),De&&e.kills>0&&ge({el:De,from:0,to:e.kills,durationMs:1050,delayMs:260,format:z=>H(Math.round(z)),scope:"result",sound:"tickAndConfirm"}),ct&&_>0?(en({el:ct,baseTo:F,finalTo:_,badgeEl:_e,baseDurationMs:820,bonusDurationMs:480,delayMs:320,format:z=>`+${H(Math.round(z))}${ue}`,scope:"result"}),oe&&ze&&tn(oe,ze,Math.min(11,Math.max(6,Math.round(_/45))),"result")):_e&&_e.classList.add("shown"),dt&&e.level>1&&ge({el:dt,from:1,to:e.level,durationMs:820,delayMs:360,format:z=>`${tt} ${Math.max(1,Math.round(z))}`,scope:"result",sound:"confirmOnly"}),ut&&m>0&&ge({el:ut,from:0,to:m,durationMs:860,delayMs:420,format:z=>`+${H(Math.round(z))} 숙련`,scope:"result",popOnFinish:!1,sound:"none"}),Et&&V>0&&ge({el:Et,from:0,to:V,durationMs:900,delayMs:440,format:z=>H(Math.round(z)),scope:"result",sound:"confirmOnly"}),de&&ne>0&&ge({el:de,from:0,to:ne,durationMs:940,delayMs:480,format:z=>H(Math.round(z)),scope:"result",sound:"none"}),Ne&&C>0&&ge({el:Ne,from:0,to:C,durationMs:960,delayMs:520,format:z=>`총 ${We(Math.round(z))}`,scope:"result",popOnFinish:!1,sound:"none"}),s.querySelectorAll("[data-dmg-val]").forEach((z,Q)=>{const pe=Number(z.dataset.dmgVal||"0");pe>0&&ge({el:z,from:0,to:pe,durationMs:880,delayMs:520+Q*55,format:Ee=>We(Math.round(Ee)),scope:"result",popOnFinish:!1,sound:"none"})});const Fe=s.querySelectorAll("[data-dmg-bar-pct]");!u.reduceMotion&&Fe.length>0&&$t({scope:"result",durationMs:780,delayMs:520,onStep:z=>{const Q=da(z);Fe.forEach(pe=>{const Ee=Number(pe.dataset.dmgBarPct||"0");pe.style.width=`${(Ee*Q).toFixed(1)}%`})},onFinish:()=>{Fe.forEach(z=>{z.style.width=`${z.dataset.dmgBarPct||"0"}%`})}}),ae&&qe&&Te&&!u.reduceMotion&&$t({scope:"result",durationMs:980,delayMs:240,onStep:z=>{const Q=da(z),pe=100-(100-se)*Q;qe.style.width=`${pe.toFixed(1)}%`,Te.textContent=`아깝다 ${Math.max(se,Math.round(pe))}%`},onFinish:()=>{qe.style.width=`${se}%`,Te.textContent=`아깝다 ${se}%`}}),e.victory&&oe&&an(oe,18,"result"),oe&&(Mt("result",()=>{oe.classList.add("u1-motion-skipped"),Fe.forEach(z=>{z.style.width=`${z.dataset.dmgBarPct||"0"}%`}),qe&&(qe.style.width=`${se}%`),Te&&(Te.textContent=`아깝다 ${se}%`)}),oe.addEventListener("pointerdown",z=>{if(!Mi("result"))return;const Q=z.target;pa("result"),(!Q||!Q.closest("button"))&&z.stopPropagation()},{capture:!0})),s.querySelector('[data-action="retry"]')?.addEventListener("click",()=>{ie("result"),n.onRetry()}),s.querySelectorAll('[data-action="training"]').forEach(z=>{z.addEventListener("click",()=>{ie("result"),n.onTraining()})}),s.querySelector('[data-action="title"]')?.addEventListener("click",()=>{ie("result"),n.onTitle()}),s.querySelector('[data-action="ranking"]')?.addEventListener("click",()=>{pa("result"),n.onRanking?.()})}const Pn=["normal","master","lethal"];function zn(s){return s<=3?1:s<=7?2:3}function Nn(s,e,t){const a=e?e.startsWith("boss_")?e:`boss_${e}`:null,r=a?nt(`${a}_face`)??nt(a)??(e?nt(e):null):null,o=s===11?"#ff4a42":t?"#e56b60":"#7b87a8";let n="";switch(s){case 1:n=`<path d="M5 17 Q20 8 35 17 Q20 20 5 17 Z" fill="#0d0f1a"/><path d="M13 19 L27 19 L29 36 L11 36 Z" fill="#0d0f1a"/><path d="M28 14 L36 30" stroke="${o}" stroke-width="2.2" stroke-linecap="round"/>`;break;case 2:n=`<path d="M11 9 Q20 6 29 9 L31 24 Q20 35 9 24 Z" fill="#0d0f1a"/><path d="M14 17 Q16.5 15 19 17 M21 17 Q23.5 15 26 17" stroke="${o}" stroke-width="1.8" fill="none"/><path d="M15 25 Q20 28 25 25" stroke="${o}" stroke-width="1.6" fill="none"/>`;break;case 3:n=`<path d="M11 8 L15 15 L25 15 L29 8 L28 19 L34 36 L6 36 L12 19 Z" fill="#0d0f1a"/><circle cx="16.5" cy="20" r="1.7" fill="${o}"/><circle cx="23.5" cy="20" r="1.7" fill="${o}"/>`;break;case 4:n=`<circle cx="14" cy="14" r="4.5" fill="#0d0f1a"/><path d="M7 36 L10 20 L18 20 L20 36 Z" fill="#0d0f1a"/><circle cx="26" cy="14" r="4.5" fill="#171b2d"/><path d="M20 36 L22 20 L30 20 L33 36 Z" fill="#171b2d"/><path d="M20 8 L20 35" stroke="${o}" stroke-width="1.4" stroke-dasharray="2 2"/>`;break;case 5:n='<path d="M20 7 Q30 10 30 23 L33 36 L7 36 L10 23 Q10 10 20 7 Z" fill="#0d0f1a"/><circle cx="20" cy="21" r="3.2" fill="#4ade80" opacity="0.88"/>';break;case 6:n='<rect x="10" y="9" width="20" height="4.5" rx="1.5" fill="#0d0f1a"/><path d="M13 13.5 L27 13.5 L31 36 L9 36 Z" fill="#0d0f1a"/><rect x="18.2" y="13.5" width="3.6" height="10" rx="1" fill="#fbbf24"/>';break;case 7:n=`<path d="M20 20 C13 9 4 11 7 20 C9 25 14 25 20 23 C26 25 31 25 33 20 C36 11 27 9 20 20 Z" fill="#0d0f1a"/><path d="M17 24 L11 35 L20 30 L29 35 L23 24 Z" fill="#0d0f1a"/><circle cx="20" cy="18" r="2.2" fill="${o}"/>`;break;case 8:n=`<path d="M15 8 Q28 20 15 32" stroke="#0d0f1a" stroke-width="3.2" fill="none" stroke-linecap="round"/><line x1="15" y1="9" x2="15" y2="31" stroke="rgba(255,255,255,0.45)" stroke-width="1.2"/><line x1="8" y1="20" x2="33" y2="20" stroke="${o}" stroke-width="2"/><polygon points="35,20 30,17 30,23" fill="${o}"/>`;break;case 9:n=`<circle cx="20" cy="11" r="4.5" fill="#0d0f1a"/><path d="M4 22 Q20 14 36 22 L33 36 L7 36 Z" fill="#0d0f1a"/><path d="M15 24 L25 24" stroke="${o}" stroke-width="2" stroke-linecap="round"/>`;break;case 10:n=`<path d="M12 11 L20 16 L28 11 L32 36 L8 36 Z" fill="#0d0f1a"/><circle cx="20" cy="12" r="3.8" fill="#0d0f1a"/><line x1="31" y1="6" x2="31" y2="36" stroke="${o}" stroke-width="2"/>`;break;default:n='<circle cx="20" cy="18" r="13" fill="#e03a34" opacity="0.45"/><path d="M9 14 L14 9 L20 13 L26 9 L31 14 L29 22 L35 36 L5 36 L11 22 Z" fill="#0b0812"/><circle cx="16.5" cy="19.5" r="1.8" fill="#ffe08a"/><circle cx="23.5" cy="19.5" r="1.8" fill="#ffe08a"/>';break}const d=r?`<img class="u1-stage-boss-img" src="${i(r)}" alt="" decoding="async" loading="lazy"/>`:"";return`
    <div class="u1-stage-boss-chip ${s===11?"finale":""}" aria-hidden="true">
      <svg viewBox="0 0 40 40" class="u1-stage-boss-svg">
        <defs>
          <radialGradient id="sbBg${s}" cx="50%" cy="38%" r="60%">
            <stop offset="0%" stop-color="${o}" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#0b0e1a" stop-opacity="0.96"/>
          </radialGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill="url(#sbBg${s})"/>
        ${n}
      </svg>
      ${d}
    </div>
  `}function qn(s,e,t,a,r,o,n,d){const c=Ss(t.stages),u=c.find(w=>w.id===r)??c[0],p=t.characters[a]??X[a],h=p?.color??"#e58aa5",b=et(h,.34),f=ot(h),x=_t(),y=c.filter(w=>e.clearedStages[w.id]?.cleared).length,S=Ha(e,u.order,t.stages[u.id]),T=Pn.map(w=>`
      <button type="button" class="u1-seg-pill-btn ${w===o?"active":""}" data-diff-id="${w}">
        ${i(n(`ui.stageSelect.diff.${w}`))}
      </button>
    `).join(""),C=c.map((w,R)=>{const P=t.stages[w.id],G=Ha(e,w.order,P),I=e.clearedStages[w.id],j=w.id===u.id,W=Math.round(w.durationSec/60),Z=zn(w.order),J=I?.clearedDifficulties?.length??(I?.cleared?1:0),le=R%2===1?"bend-right":"bend-left",ce=w.order===11,ae=I?.cleared?L("check",13):G?String(w.order):L("lock",11);let se="";I?.cleared?se=`<span class="u1-path-pill cleared">${i(n("ui.common.cleared"))} ${la(J,3)}</span>`:G?se=`<span class="u1-path-pill u1-tier-stars" aria-label="위험도">${la(Z,3)}</span>`:se=`<span class="u1-path-pill">${i(n("ui.common.locked"))}</span>`;let q="";if(!G&&w.order>1){const ne=`ch${String(w.order-1).padStart(2,"0")}`,fe=Re(ne),ve=e.clearedStages[ne],oe=c[w.order-2]?.durationSec??600,ye=ve&&ve.bestTimeSec>0?` (최고 ${he(ve.bestTimeSec)} / ${he(oe)})`:"";q=`<div class="u1-path-lock-note">${i(`${fe}에서 새벽까지 버티면 해금${ye}`)}</div>`}const _=I&&I.bestTimeSec>0?`<div class="u1-path-best">${i(n("ui.common.bestRecord"))} ${he(I.bestTimeSec)} · ${i(n("ui.hud.kills"))} ${H(I.bestKills)}</div>`:q,ee=P?.boss,F=ee&&t.enemies[ee]?.name||w.bossName,B=Nn(w.order,ee,G),m=Le(`${w.id}_thumb`)??Le(`${w.id}_1`),N=`<div class="u1-path-card-art${m?" loaded":""}" data-story-art="${i(w.id)}"${m?` style="background-image:url('${i(m)}')"`:""} aria-hidden="true"></div>`,K=ce?`<div class="u1-finale-crown-badge">${i(n("ui.stageSelect.finaleBadge"))}</div>`:"",V=`<div class="u1-path-schedule" aria-label="등장 시간표">${Ma(w.id,t.stages,t.enemies).map(ne=>{const fe=Math.floor(ne.atSec/60),ve=String(ne.atSec%60).padStart(2,"0"),oe=ne.kind==="boss"?"마두":"소두목";return`<div class="u1-sched-row ${ne.kind==="boss"?"boss":"mid"}"><em class="u1-sched-time u1-tabular-num">${fe}:${ve}</em><span class="u1-sched-role">${oe}</span><span class="u1-sched-name">${i(ne.name)}</span></div>`}).join("")}</div>`;return`
        <div class="u1-path-node-wrap ${le} ${ce?"finale":""} ${j?"selected":""} ${I?.cleared?"cleared":""} ${G?"":"locked"}">
          <div class="u1-path-dot">${ae}</div>
          <button type="button" class="u1-path-card${m?" has-story-art":""}" data-stage-id="${i(w.id)}" aria-current="${j?"true":"false"}">
            ${N}
            ${K}
            <div class="u1-path-card-body">
              ${B}
              <div class="u1-path-card-copy">
                <div class="u1-path-card-head">
                  <span class="u1-path-title">${w.order}장 · ${i(w.name)}</span>
                  ${se}
                </div>
                <div class="u1-path-story">${i(w.storyLine)}</div>
                <div class="u1-path-meta">
                  <span>${i(n("ui.stageSelect.bossLabel"))} ${i(F)}</span>
                  <span>${W}${i(n("ui.common.minUnit"))}</span>
                  <span>${i(w.guardianSect)}</span>
                </div>
                ${V}
                ${_}
              </div>
            </div>
          </button>
        </div>
      `}).join(""),E=S?`${u.order}장 · ${n("ui.stageSelect.startRun")}`:`${u.order-1}장에서 새벽까지 버티면 해금`,$=s.querySelector(".u1-scroll-body")?.scrollTop??0;s.innerHTML=`
    <div
      class="u1-screen u1-modern-bg"
      style="--sect-color:${i(h)};--sect-glow:${b};--sect-contrast:${f}"
    >
      <header class="u1-topbar">
        <button type="button" class="u1-icon-circle-btn" data-action="back" aria-label="${i(n("ui.common.back"))}">
          ${L("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${i(n("ui.stageSelect.heading"))}</div>
          <div class="u1-topbar-sub">${i(x?"전 산문 개방 (11/11장)":n("ui.stageSelect.mapProgress",{cleared:y,total:c.length}))}</div>
        </div>
        ${p?`<span class="u1-silver-chip" style="color:${i(h)}">${i(p.name)}</span>`:'<span style="width:48px"></span>'}
      </header>

      <div class="u1-seg-pill" role="radiogroup" aria-label="${i(n("ui.stageSelect.difficultyLabel"))}">
        ${T}
      </div>
      <div class="u1-diff-caption">${i(n(`ui.stageSelect.diffDesc.${o}`))}</div>

      <div class="u1-scroll-body">
        <div class="u1-path-list u1-road-map">${C}</div>
      </div>

      <footer class="u1-sticky-bottom">
        <button type="button" class="u1-btn u1-btn-cta u1-grow" data-action="start" ${S?"":"disabled"}>
          ${L("play",18)}
          <span>${i(E)}</span>
        </button>
      </footer>
    </div>
  `;const v=s.querySelector(".u1-scroll-body");v&&($>0?v.scrollTop=$:u.order>=5&&window.requestAnimationFrame(()=>{s.querySelector('[aria-current="true"]')?.scrollIntoView({block:"center"})})),s.querySelectorAll(".u1-stage-boss-img").forEach(w=>{const R=w.closest(".u1-stage-boss-chip"),P=()=>{w.classList.add("loaded"),R?.classList.add("has-real-portrait")};w.addEventListener("load",P),w.addEventListener("error",()=>w.remove()),w.complete&&w.naturalWidth>0&&P()}),Je(()=>{s.isConnected&&s.querySelectorAll("[data-story-art]").forEach(w=>{if(w.classList.contains("loaded"))return;const R=w.dataset.storyArt;if(!R)return;const P=Le(`${R}_thumb`)??Le(`${R}_1`);P&&(w.style.backgroundImage=`url("${P}")`,w.classList.add("loaded"),w.closest(".u1-path-card")?.classList.add("has-story-art"))})}),s.querySelectorAll("[data-diff-id]").forEach(w=>{w.addEventListener("click",()=>{const R=w.dataset.diffId;R&&d.onSelectDifficulty(R)})}),s.querySelectorAll("[data-stage-id]").forEach(w=>{w.addEventListener("click",()=>{const R=w.dataset.stageId;R&&d.onSelectStage(R)})}),s.querySelector('[data-action="back"]')?.addEventListener("click",d.onBack),s.querySelector('[data-action="start"]')?.addEventListener("click",()=>{S&&d.onStartRun(u.id,o)})}const On=["full","reduced","off"],Hn=["auto","low","medium","high"],_n=["normal","large","xlarge"],Fn=["low","normal","high"],va=[{id:"red",hex:"#e54840"},{id:"orange",hex:"#ff8c24"},{id:"cyan",hex:"#22d3ee"},{id:"yellow",hex:"#facc15"}];class jn{el;t;callbacks;openState=!1;allowReset=!1;confirmReset=!1;importDrawerOpen=!1;statusNotice="";statusIsError=!1;nicknameNotice="";nicknameNoticeErr=!1;nicknameDraft="";nicknameComposing=!1;accountLinking=!1;accountNotice="";accountNoticeErr=!1;couponDraft="";couponSubmitting=!1;couponError="";couponRewards=[];couponFailStreak=0;couponLockUntil=0;couponLockTimer=null;couponHistory=[];vvHandler=null;settings=null;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="42",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",a=>{a.target===this.el&&this.callbacks.onClose()})}isOpenModal(){return this.openState}open(e,t){this.openState=!0,this.allowReset=t,this.confirmReset=!1,this.importDrawerOpen=!1,this.statusNotice="",this.statusIsError=!1,this.nicknameNotice="",this.nicknameNoticeErr=!1,this.nicknameDraft=this.callbacks.getAuthInfo?.().session.displayName||"",this.couponError="",this.couponRewards=[],this.couponSubmitting=!1,this.couponHistory=fi(),this.settings=Be({...e}),this.el.style.display="flex",this.attachVisualViewport(),this.startLockCountdownIfNeeded(),this.render()}syncSettings(e){this.settings=Be({...e}),this.openState&&this.render()}close(){this.openState&&(ie("coupon"),this.clearLockTimer(),this.detachVisualViewport(),this.el.style.removeProperty("--u1-kb-pad"),this.openState=!1,this.confirmReset=!1,this.importDrawerOpen=!1,this.statusNotice="",this.el.style.display="none",this.el.innerHTML="")}clearLockTimer(){this.couponLockTimer!==null&&(window.clearInterval(this.couponLockTimer),this.couponLockTimer=null)}getCouponLockRemainSec(){return Math.max(0,Math.ceil((this.couponLockUntil-Date.now())/1e3))}startLockCountdownIfNeeded(){this.clearLockTimer(),!(this.getCouponLockRemainSec()<=0)&&(this.couponLockTimer=window.setInterval(()=>{if(!this.openState){this.clearLockTimer();return}const e=this.getCouponLockRemainSec(),t=this.el.querySelector('[data-ref="couponError"]');e<=0?(this.clearLockTimer(),this.couponFailStreak=0,this.couponError="",this.render()):t&&(t.textContent=this.t("ui.coupon.errLocked",{sec:e}))},500))}attachVisualViewport(){this.detachVisualViewport();const e=window.visualViewport;if(!e)return;const t=()=>{if(!this.openState)return;const a=Math.max(0,window.innerHeight-e.height-e.offsetTop);a>80?this.el.style.setProperty("--u1-kb-pad",`${Math.round(a+12)}px`):this.el.style.removeProperty("--u1-kb-pad")};this.vvHandler=t,e.addEventListener("resize",t)}detachVisualViewport(){const e=window.visualViewport;e&&this.vvHandler&&e.removeEventListener("resize",this.vvHandler),this.vvHandler=null}updateSetting(e){this.settings&&(this.settings=Be({...this.settings,...e}),this.callbacks.onChange({...this.settings}),this.render())}render(){if(!this.settings)return;const e=this.settings,t=this.t,a=On.map(m=>`
        <button type="button" class="u1-mini-seg-btn ${e.screenShake===m?"active":""}" data-shake="${m}">
          ${i(t(`ui.settings.shake.${m}`))}
        </button>
      `).join(""),r=Hn.map(m=>`
        <button type="button" class="u1-mini-seg-btn ${e.quality===m?"active":""}" data-quality="${m}">
          ${i(t(`ui.settings.quality.${m}`))}
        </button>
      `).join(""),o=_n.map(m=>`
        <button type="button" class="u1-mini-seg-btn ${e.textScale===m?"active":""}" data-text-scale="${m}">
          ${i(t(`ui.settings.textScale.${m}`))}
        </button>
      `).join(""),n=Fn.map(m=>`
        <button type="button" class="u1-mini-seg-btn ${e.swipeDashSensitivity===m?"active":""}" data-swipe-sens="${m}" ${e.swipeDashEnabled?"":"disabled"}>
          ${i(t(`ui.settings.swipeSens.${m}`))}
        </button>
      `).join(""),d=va.map(m=>`
        <button
          type="button"
          class="u1-rim-swatch-btn ${e.colorblindEnemyRim===m.id?"active":""}"
          data-enemy-rim="${m.id}"
          aria-pressed="${e.colorblindEnemyRim===m.id}"
        >
          <span class="u1-rim-dot" style="background:${m.hex};box-shadow:0 0 8px ${m.hex}"></span>
          <span>${i(t(`ui.settings.rim.${m.id}`))}</span>
        </button>
      `).join(""),c=wn(),u=xa(),p=Ci(),h=this.callbacks.onOpenHelp?`
        <div class="u1-section-label">${i(t("ui.settings.helpSection"))}</div>
        <div class="u1-save-btn-row">
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="open-help">
            ${L("records",15)}
            <span>${i(t("ui.settings.openHelp"))}</span>
          </button>
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="open-credits">
            ${L("trophy",15)}
            <span>${i(t("ui.settings.openCredits"))}</span>
          </button>
        </div>
      `:"",b=`
      <div class="u1-section-label">${i(t("ui.settings.pwaSection"))}</div>
      <div class="u1-save-btn-row">
        <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="fullscreen">
          ${L("fullscreen",16)}
          <span>${i(t(c?"ui.settings.exitFullscreen":"ui.settings.fullscreen"))}</span>
        </button>
        ${u?`<button type="button" class="u1-btn u1-btn-sect u1-compact-btn" data-action="install-pwa">
                 ${L("download",16)}
                 <span>${i(t("ui.settings.installApp"))}</span>
               </button>`:""}
      </div>
      ${p?"":`<div class="u1-pwa-guide-line">${i(t(u?"ui.pwa.installHintPrompt":"ui.pwa.installHintManual"))}</div>`}
    `,f=this.importDrawerOpen?`
        <div class="u1-import-drawer">
          <div class="u1-setting-desc" style="margin-bottom:6px">${i(t("ui.settings.importHint"))}</div>
          <div class="u1-save-btn-row" style="margin-bottom:6px">
            <label class="u1-btn u1-btn-glass u1-compact-btn" style="cursor:pointer">
              ${L("upload",15)}
              <span>${i(t("ui.settings.importFile"))}</span>
              <input type="file" accept=".json,application/json" data-ref="importFile" style="display:none"/>
            </label>
          </div>
          <textarea class="u1-save-textarea" data-ref="importText" rows="3" placeholder="내보낸 저장 기록을 여기에 붙여 넣으시오"></textarea>
          <button type="button" class="u1-btn u1-btn-sect u1-compact-btn" style="width:100%;margin-top:6px" data-action="apply-import">
            <span>${i(t("ui.settings.importApply"))}</span>
          </button>
        </div>
      `:"",x=this.callbacks.getAuthInfo?.(),y=x?.session.displayName||t("ui.settings.accountGuest"),k=x?.config.serverLabel||t("ui.auth.serverLabel"),S=this.nicknameDraft||y,T=kt(S),C=this.nicknameNotice?`<div class="u1-settings-notice ${this.nicknameNoticeErr?"error":""}" data-ref="nickNotice">${i(this.nicknameNotice)}</div>`:"",E=x?.session.mode==="google",$=this.accountNotice?`<div class="u1-settings-notice ${this.accountNoticeErr?"error":""}" data-ref="accountNotice">${i(this.accountNotice)}</div>`:"",v=`
      <div class="u1-section-label">${i(t("ui.settings.accountSection"))}</div>
      <div class="u1-account-card ${E?"is-google":""}">
        <div class="u1-account-info">
          <div class="u1-account-name-row">
            <strong class="u1-account-name">${i(y)}</strong>
            ${k?`<span class="u1-test-server-badge compact">${i(k)}</span>`:""}
            ${E?`<span class="u1-google-linked-pill">${i(t("ui.settings.accountLinkedBadge"))}</span>`:""}
          </div>
          <div class="u1-setting-desc">${i(t(E?"ui.settings.accountLinkedDesc":"ui.settings.accountLinkTransfer"))}</div>
        </div>
        ${E?`<button type="button" class="u1-btn u1-btn-glass u1-account-link-btn" data-action="sign-out">
                 <span>${i(t("ui.settings.signOutBtn"))}</span>
               </button>`:`<button type="button" class="u1-btn u1-btn-glass u1-account-link-btn" data-action="link-google" ${this.accountLinking?"disabled":""}>
                 <span>${i(this.accountLinking?t("ui.settings.accountLinking"):t("ui.settings.accountLinkGoogleBtn"))}</span>
               </button>`}
      </div>
      ${$}
      ${this.callbacks.onChangeNickname?`
        <div class="u1-settings-nick-box">
          <div class="u1-settings-nick-head">
            <span class="u1-setting-name">${i(t("ui.nickname.editLabel"))}</span>
            <span class="u1-nick-count ${T>Ae?"over":""}" data-ref="settingsNickCount">${T} / ${Ae}자</span>
          </div>
          <div class="u1-settings-nick-row">
            <input
              type="text"
              class="u1-nick-input u1-settings-nick-input"
              data-ref="settingsNickInput"
              value="${i(S)}"
              placeholder="${i(t("ui.nickname.placeholder"))}"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              aria-label="${i(t("ui.nickname.label"))}"
            />
            <button type="button" class="u1-btn u1-btn-glass u1-compact-btn u1-settings-nick-rand" data-action="settings-nick-random">
              <span>${i(t("ui.nickname.randomBtn"))}</span>
            </button>
            <button type="button" class="u1-btn u1-btn-sect u1-compact-btn u1-settings-nick-save" data-action="settings-nick-save">
              <span>${i(t("ui.nickname.saveBtn"))}</span>
            </button>
          </div>
          <div class="u1-setting-desc">${i(t("ui.nickname.ruleHint"))}</div>
          ${C}
        </div>
      `:""}
    `,w=this.getCouponLockRemainSec(),R=w>0,P=R?t("ui.coupon.errLocked",{sec:w}):this.couponError,G=m=>{try{const N=new Date(m);return`${String(N.getMonth()+1).padStart(2,"0")}.${String(N.getDate()).padStart(2,"0")}`}catch{return"--.--"}},I=this.couponRewards.length>0?`
          <div class="u1-coupon-reward-card" role="status" data-ref="couponRewardCard">
            <div class="u1-coupon-reward-head">
              ${L("trophy",15)}
              <span>${i(t("ui.coupon.rewardTitle"))}</span>
            </div>
            <div class="u1-coupon-reward-items">
              ${this.couponRewards.map((m,N)=>{const K=m.type==="silver"||m.type==="gold",O=m.type==="reroll"||m.type==="rerollTicket",ke=L(K?"silver":O?"reroll":"check",18),V=m.label?m.label:K?"은자":O?"새로고침권":m.type,ne=K?"냥":O?"장":"";return`
                    <div class="u1-coupon-reward-pill">
                      <span class="u1-coupon-reward-ico">${ke}</span>
                      <span class="u1-coupon-reward-k">${i(V)}</span>
                      <strong class="u1-coupon-reward-v u1-tabular-num" data-coupon-count="${N}" data-coupon-target="${m.amount}" data-coupon-unit="${i(ne)}">+${H(m.amount)}${i(ne)}</strong>
                    </div>
                  `}).join("")}
            </div>
          </div>
        `:"",j=this.couponHistory.length>0?`
          <div class="u1-coupon-history-wrap">
            <div class="u1-coupon-history-head">${i(t("ui.coupon.historyTitle"))}</div>
            <div class="u1-coupon-history-list">
              ${this.couponHistory.slice(0,8).map(m=>`
                    <div class="u1-coupon-history-row">
                      <code class="u1-coupon-hist-code u1-tabular-num">${i(m.prefix4)}****</code>
                      <span class="u1-coupon-hist-date u1-tabular-num">${i(G(m.redeemedAt))}</span>
                      <span class="u1-coupon-hist-reward">${i(m.rewardSummary)}</span>
                    </div>
                  `).join("")}
            </div>
          </div>
        `:`<div class="u1-coupon-history-empty">${i(t("ui.coupon.historyEmpty"))}</div>`,W=`
      <div class="u1-section-label">${i(t("ui.coupon.section"))}</div>
      <div class="u1-coupon-box" data-ref="couponBox">
        <div class="u1-coupon-input-grid">
          <input
            type="text"
            class="u1-nick-input u1-coupon-input u1-tabular-num"
            data-ref="couponInput"
            value="${i(this.couponDraft)}"
            maxlength="${Sa}"
            placeholder="${i(t("ui.coupon.placeholder"))}"
            autocomplete="off"
            autocapitalize="characters"
            spellcheck="false"
            aria-label="${i(t("ui.coupon.section"))}"
            ${R||this.couponSubmitting?"disabled":""}
          />
          <button
            type="button"
            class="u1-btn u1-btn-sect u1-compact-btn u1-coupon-submit-btn"
            data-action="redeem-coupon"
            ${R||this.couponSubmitting||this.couponDraft.length<sa?"disabled":""}
          >
            <span>${i(t("ui.coupon.submitBtn"))}</span>
          </button>
        </div>
        <div class="u1-setting-desc">${i(t("ui.coupon.ruleHint"))}</div>
        ${P?`<div class="u1-settings-notice error" role="alert" data-ref="couponError">${i(P)}</div>`:""}
        ${I}
        ${j}
      </div>
    `,Z=this.statusNotice?`<div class="u1-settings-notice ${this.statusIsError?"error":""}">${i(this.statusNotice)}</div>`:"",J=this.allowReset?`
        <div class="u1-section-label">${i(t("ui.settings.dataSection"))}</div>
        ${Z}
        <div class="u1-save-btn-row">
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="export-save">
            ${L("download",15)}
            <span>${i(t("ui.settings.exportSave"))}</span>
          </button>
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="toggle-import">
            ${L("upload",15)}
            <span>${i(t("ui.settings.importSave"))}</span>
          </button>
        </div>
        ${f}
        <button type="button" class="u1-btn ${this.confirmReset?"u1-btn-danger":"u1-btn-glass"} u1-compact-btn" style="width:100%;margin-top:6px" data-action="reset-save">
          <span>${i(this.confirmReset?t("ui.settings.resetConfirm"):t("ui.settings.resetSave"))}</span>
        </button>
      `:"",le=this.el.querySelector(".u1-sheet-body")?.scrollTop??0;this.el.innerHTML=`
      <div class="u1-sheet-panel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div class="u1-sheet-title">${i(t("ui.settings.title"))}</div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${i(t("ui.common.close"))}">
            ${L("close",18)}
          </button>
        </div>

        <div class="u1-sheet-body">
          <div class="u1-section-label">${i(t("ui.settings.soundSection"))}</div>

          <div class="u1-audio-bus-card ${e.bgmEnabled&&!e.muted?"":"is-off"}">
            <div class="u1-audio-bus-top">
              <div class="u1-audio-bus-label-wrap">
                <span class="u1-audio-bus-ico">${L(e.bgmEnabled&&!e.muted?"musicOn":"musicOff",18)}</span>
                <div>
                  <div class="u1-setting-name">${i(t("ui.audio.bgmLabel"))}</div>
                  <div class="u1-audio-bus-pct u1-tabular-num" data-ref="bgmPctLabel">${Math.round(e.bgmVolume*100)}%${e.bgmEnabled&&!e.muted?"":` · ${i(t("ui.audio.stateOff"))}`}</div>
                </div>
              </div>
              <button type="button" class="u1-switch u1-switch-lg ${e.bgmEnabled&&!e.muted?"on":""}" data-toggle="bgmEnabled" role="switch" aria-checked="${e.bgmEnabled&&!e.muted}" aria-label="${i(t("ui.audio.bgmLabel"))}"></button>
            </div>
            <input type="range" class="u1-slider u1-audio-bus-slider" min="0" max="100" value="${Math.round(e.bgmVolume*100)}" data-range="bgmVolume" ${e.muted||!e.bgmEnabled?"disabled":""}/>
          </div>

          <div class="u1-audio-bus-card ${e.sfxEnabled&&!e.muted?"":"is-off"}">
            <div class="u1-audio-bus-top">
              <div class="u1-audio-bus-label-wrap">
                <span class="u1-audio-bus-ico">${L(e.sfxEnabled&&!e.muted?"sfxOn":"sfxOff",18)}</span>
                <div>
                  <div class="u1-setting-name">${i(t("ui.audio.sfxLabel"))}</div>
                  <div class="u1-audio-bus-pct u1-tabular-num" data-ref="sfxPctLabel">${Math.round(e.sfxVolume*100)}%${e.sfxEnabled&&!e.muted?"":` · ${i(t("ui.audio.stateOff"))}`}</div>
                </div>
              </div>
              <button type="button" class="u1-switch u1-switch-lg ${e.sfxEnabled&&!e.muted?"on":""}" data-toggle="sfxEnabled" role="switch" aria-checked="${e.sfxEnabled&&!e.muted}" aria-label="${i(t("ui.audio.sfxLabel"))}"></button>
            </div>
            <input type="range" class="u1-slider u1-audio-bus-slider" min="0" max="100" value="${Math.round(e.sfxVolume*100)}" data-range="sfxVolume" ${e.muted||!e.sfxEnabled?"disabled":""}/>
          </div>

          <div class="u1-setting-row">
            <span class="u1-setting-name">${i(t("ui.settings.mute"))} <kbd class="u1-inline-kbd">M</kbd></span>
            <button type="button" class="u1-switch ${e.muted?"on":""}" data-toggle="muted" role="switch" aria-checked="${e.muted}" aria-label="${i(t("ui.settings.mute"))}"></button>
          </div>

          <div class="u1-section-label">${i(t("ui.settings.accessSection"))}</div>

          <div class="u1-setting-row u1-setting-col">
            <span class="u1-setting-name">${i(t("ui.settings.textScale"))}</span>
            <div class="u1-mini-seg u1-mini-seg-full">${o}</div>
          </div>

          <div class="u1-setting-row u1-setting-col">
            <span class="u1-setting-name">${i(t("ui.settings.colorblindRim"))}</span>
            <div class="u1-rim-swatches">${d}</div>
          </div>

          <div class="u1-section-label">${i(t("ui.settings.visualSection"))}</div>

          <div class="u1-setting-row u1-setting-col">
            <span class="u1-setting-name">${i(t("ui.settings.quality"))}</span>
            <div class="u1-mini-seg u1-mini-seg-4">${r}</div>
          </div>

          <div class="u1-setting-row">
            <span class="u1-setting-name">${i(t("ui.settings.shake"))}</span>
            <div class="u1-mini-seg">${a}</div>
          </div>

          <div class="u1-setting-row">
            <span class="u1-setting-name">${i(t("ui.settings.reduceFlash"))}</span>
            <button type="button" class="u1-switch ${e.reduceFlash?"on":""}" data-toggle="reduceFlash" role="switch" aria-checked="${e.reduceFlash}" aria-label="${i(t("ui.settings.reduceFlash"))}"></button>
          </div>

          <div class="u1-setting-row">
            <div style="min-width:0;flex:1">
              <div class="u1-setting-name">${i(t("ui.settings.bloodEffect"))}</div>
              <div class="u1-setting-desc">${i(t("ui.settings.bloodEffectDesc"))}</div>
            </div>
            <button type="button" class="u1-switch ${e.bloodEffect!==!1?"on":""}" data-toggle="bloodEffect" role="switch" aria-checked="${e.bloodEffect!==!1}" aria-label="${i(t("ui.settings.bloodEffect"))}"></button>
          </div>

          <div class="u1-setting-row">
            <span class="u1-setting-name">${i(t("ui.settings.vibration"))}</span>
            <button type="button" class="u1-switch ${e.vibration?"on":""}" data-toggle="vibration" role="switch" aria-checked="${e.vibration}" aria-label="${i(t("ui.settings.vibration"))}"></button>
          </div>

          <div class="u1-section-label">${i(t("ui.settings.controlSection"))}</div>

          <div class="u1-setting-row">
            <div style="min-width:0;flex:1">
              <div class="u1-setting-name">${i(t("ui.settings.swipeDash"))}</div>
              <div class="u1-setting-desc">${i(t("ui.settings.swipeDashDesc"))}</div>
            </div>
            <button type="button" class="u1-switch ${e.swipeDashEnabled?"on":""}" data-toggle="swipeDashEnabled" role="switch" aria-checked="${e.swipeDashEnabled}" aria-label="${i(t("ui.settings.swipeDash"))}"></button>
          </div>

          <div class="u1-setting-row ${e.swipeDashEnabled?"":"u1-setting-disabled"}">
            <span class="u1-setting-name">${i(t("ui.settings.swipeSens"))}</span>
            <div class="u1-mini-seg">${n}</div>
          </div>

          <div class="u1-setting-row">
            <div style="min-width:0;flex:1">
              <div class="u1-setting-name">${i(t("ui.settings.leftHandMode"))}</div>
              <div class="u1-setting-desc">${i(t("ui.settings.leftHandDesc"))}</div>
            </div>
            <button type="button" class="u1-switch ${e.leftHandMode?"on":""}" data-toggle="leftHandMode" role="switch" aria-checked="${e.leftHandMode}" aria-label="${i(t("ui.settings.leftHandMode"))}"></button>
          </div>

          ${Ei(t)}

          ${h}
          ${b}
          ${v}
          ${W}
          ${J}
        </div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${i(t("ui.common.confirm"))}</span>
          </button>
        </div>
      </div>
    `;const ce=this.el.querySelector(".u1-sheet-body");ce&&le>0&&(ce.scrollTop=le),this.el.querySelectorAll('[data-action="close"]').forEach(m=>{m.addEventListener("click",()=>this.callbacks.onClose())}),this.el.querySelectorAll("[data-toggle]").forEach(m=>{m.addEventListener("click",()=>{const N=m.dataset.toggle;if(this.settings){if((N==="bgmEnabled"||N==="sfxEnabled")&&this.settings.muted){this.updateSetting({muted:!1,[N]:!0});return}this.updateSetting({[N]:!this.settings[N]})}})}),this.el.querySelectorAll("[data-swipe-sens]").forEach(m=>{m.addEventListener("click",()=>{const N=m.dataset.swipeSens;this.updateSetting({swipeDashSensitivity:N})})}),this.el.querySelectorAll("[data-range]").forEach(m=>{m.addEventListener("input",()=>{const N=m.dataset.range,K=Math.max(0,Math.min(1,Number(m.value)/100));if(!this.settings)return;this.settings=Be({...this.settings,[N]:K}),this.callbacks.onChange({...this.settings});const O=N==="sfxVolume"?"sfxPctLabel":"bgmPctLabel",ke=this.el.querySelector(`[data-ref="${O}"]`);ke&&(ke.textContent=`${Math.round(K*100)}%`)})}),this.el.querySelectorAll("[data-shake]").forEach(m=>{m.addEventListener("click",()=>{const N=m.dataset.shake;this.updateSetting({screenShake:N})})}),this.el.querySelectorAll("[data-quality]").forEach(m=>{m.addEventListener("click",()=>{const N=m.dataset.quality;this.updateSetting({quality:N})})}),this.el.querySelectorAll("[data-text-scale]").forEach(m=>{m.addEventListener("click",()=>{const N=m.dataset.textScale;this.updateSetting({textScale:N})})}),this.el.querySelectorAll("[data-enemy-rim]").forEach(m=>{m.addEventListener("click",()=>{const N=m.dataset.enemyRim;this.updateSetting({colorblindEnemyRim:N})})}),this.el.querySelector('[data-action="open-help"]')?.addEventListener("click",()=>{this.callbacks.onOpenHelp?.("power")}),this.el.querySelector('[data-action="open-credits"]')?.addEventListener("click",()=>{this.callbacks.onOpenHelp?.("credits")}),this.el.querySelector('[data-action="link-google"]')?.addEventListener("click",()=>{this.accountLinking||(this.accountLinking=!0,this.accountNotice="",this.render(),Promise.resolve(this.callbacks.onLinkGoogle?.()??{ok:!1,message:t("ui.auth.errRetry")}).then(m=>{this.accountLinking=!1,typeof m=="string"?(this.accountNotice=m,this.accountNoticeErr=!1):(this.accountNotice=m.message||(m.ok?t("ui.settings.accountLinkedBadge"):t("ui.auth.errRetry")),this.accountNoticeErr=!m.ok),this.openState&&this.render()}))}),this.el.querySelector('[data-action="sign-out"]')?.addEventListener("click",()=>{Promise.resolve(this.callbacks.onSignOut?.()).then(()=>{this.accountNotice=t("ui.settings.signedOutToast"),this.accountNoticeErr=!1,this.openState&&this.render()})});const ae=this.el.querySelector('[data-ref="settingsNickInput"]'),se=this.el.querySelector('[data-ref="settingsNickCount"]'),q=m=>{this.nicknameDraft=m;const N=kt(m);se&&(se.textContent=`${N} / ${Ae}자`,se.classList.toggle("over",N>Ae))};ae&&(ae.addEventListener("compositionstart",()=>{this.nicknameComposing=!0}),ae.addEventListener("compositionend",()=>{this.nicknameComposing=!1,q(ae.value)}),ae.addEventListener("input",()=>{q(ae.value)}),ae.addEventListener("keydown",m=>{m.key==="Enter"&&!this.nicknameComposing&&(m.preventDefault(),this.el.querySelector('[data-action="settings-nick-save"]')?.click())})),this.el.querySelector('[data-action="settings-nick-random"]')?.addEventListener("click",()=>{const m=pi(this.nicknameDraft);this.nicknameDraft=m,ae&&(ae.value=m,q(m))}),this.el.querySelector('[data-action="settings-nick-save"]')?.addEventListener("click",()=>{if(this.nicknameComposing)return;const m=ae?ae.value:this.nicknameDraft,N=Ie(m);if(!N.valid||!N.cleaned){this.nicknameNotice=N.error||t("ui.nickname.invalidFallback"),this.nicknameNoticeErr=!0,this.render();return}Promise.resolve(this.callbacks.onChangeNickname?.(N.cleaned)).then(K=>{K&&K.ok?(this.nicknameDraft=K.nickname||N.cleaned||this.nicknameDraft,this.nicknameNotice=t("ui.nickname.savedDone",{name:this.nicknameDraft}),this.nicknameNoticeErr=!1):(this.nicknameNotice=K?.error||t("ui.nickname.invalidFallback"),this.nicknameNoticeErr=!0),this.openState&&this.render()})});const _=this.el.querySelector('[data-ref="couponInput"]'),ee=this.el.querySelector('[data-action="redeem-coupon"]');if(_){const m=()=>{const N=xt(_.value);_.value!==N&&(_.value=N),this.couponDraft=N,ee&&(ee.disabled=this.getCouponLockRemainSec()>0||this.couponSubmitting||N.length<sa)};_.addEventListener("input",m),_.addEventListener("paste",N=>{const K=N.clipboardData?.getData("text")??"";if(K){N.preventDefault();const O=xt(K);_.value=O,m()}}),_.addEventListener("focus",()=>{window.setTimeout(()=>{_.scrollIntoView({block:"center",behavior:"smooth"})},180)}),_.addEventListener("keydown",N=>{N.key==="Enter"&&(N.preventDefault(),ee?.click())})}const F=m=>{if(m.message&&m.message.trim())return m.message.trim();switch(m.reason){case"invalid_format":return t("ui.coupon.errFormat");case"already_used":return t("ui.coupon.errAlreadyUsed");case"expired":return t("ui.coupon.errExpired");case"rate_limited":case"error":return t("ui.coupon.errRetry");default:return t("ui.coupon.errNotFound")}};ee?.addEventListener("click",()=>{if(this.couponSubmitting||this.getCouponLockRemainSec()>0)return;const m=xt(_?_.value:this.couponDraft);if(this.couponDraft=m,!hi(m)){this.couponError=t("ui.coupon.errFormat"),this.couponRewards=[],this.render();return}this.couponSubmitting=!0,this.couponError="",this.couponRewards=[],this.render(),(this.callbacks.onRedeemCoupon?Promise.resolve(this.callbacks.onRedeemCoupon(m)):bi(m)).then(K=>{if(this.couponSubmitting=!1,K.ok){const O=$a(K);this.couponFailStreak=0,this.couponLockUntil=0,this.clearLockTimer(),this.couponError="",this.couponRewards=O,this.couponDraft="",this.couponHistory=ns(m,O,K.redeemedAt??Date.now()),this.openState&&(this.render(),this.animateCouponRewardCounts())}else this.couponRewards=[],this.couponFailStreak+=1,this.couponFailStreak>=is?(this.couponLockUntil=Date.now()+Fa,this.couponError=t("ui.coupon.errLocked",{sec:Math.ceil(Fa/1e3)}),this.startLockCountdownIfNeeded()):this.couponError=F(K),this.openState&&this.render()})}),this.el.querySelector('[data-action="fullscreen"]')?.addEventListener("click",()=>{Sn().then(()=>{this.openState&&this.render()})}),this.el.querySelector('[data-action="install-pwa"]')?.addEventListener("click",()=>{Ti().then(()=>{this.openState&&this.render()})}),this.el.querySelector('[data-action="export-save"]')?.addEventListener("click",()=>{const m=this.callbacks.onExportSave();try{const N=new Blob([m],{type:"application/json"}),K=URL.createObjectURL(N),O=document.createElement("a");O.href=K,O.download="gupa-survivors-save.json",document.body.appendChild(O),O.click(),O.remove(),window.setTimeout(()=>URL.revokeObjectURL(K),1e3)}catch{}navigator.clipboard?.writeText&&navigator.clipboard.writeText(m).catch(()=>{}),this.statusNotice=t("ui.settings.exportDone"),this.statusIsError=!1,this.render()}),this.el.querySelector('[data-action="toggle-import"]')?.addEventListener("click",()=>{this.importDrawerOpen=!this.importDrawerOpen,this.statusNotice="",this.render()});const B=this.el.querySelector('[data-ref="importFile"]');B?.addEventListener("change",()=>{const m=B.files?.[0];m&&m.text().then(N=>{const K=this.el.querySelector('[data-ref="importText"]');K&&(K.value=N)})}),this.el.querySelector('[data-action="apply-import"]')?.addEventListener("click",()=>{const N=this.el.querySelector('[data-ref="importText"]')?.value.trim()??"";if(!N){this.statusNotice=t("ui.settings.importError"),this.statusIsError=!0,this.render();return}this.callbacks.onImportSave(N)?(this.importDrawerOpen=!1,this.statusNotice=t("ui.settings.importSuccess"),this.statusIsError=!1,this.render()):(this.statusNotice=t("ui.settings.importError"),this.statusIsError=!0,this.render())}),this.el.querySelector('[data-action="reset-save"]')?.addEventListener("click",()=>{this.confirmReset?(this.confirmReset=!1,this.callbacks.onResetSave()):(this.confirmReset=!0,this.render())})}animateCouponRewardCounts(){ie("coupon"),this.el.querySelectorAll("[data-coupon-count]").forEach(t=>{const a=Number(t.dataset.couponTarget??0),r=t.dataset.couponUnit??"";!Number.isFinite(a)||a<=0||ge({el:t,from:0,to:a,durationMs:460,format:o=>`+${H(Math.round(o))}${r}`,scope:"coupon",popOnFinish:!0,sound:"confirmOnly"})})}}function oi(s,e){return s===0?`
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
  `}function Un(s,e,t,a,r,o){const n=Me.find(S=>S.id===e)??Me[0],d=a.characters[t]??X[t]??X.huashan,c=d.color,u=et(c,.38),p=ot(c),h=[1,2,3].map(S=>{const T=`story.${e}.cut${S}`,C=r(T);return C!==T?C:S===1?`${n.order}장 ${n.name}. 붉은 달빛이 산문을 덮쳤다.`:S===2?`마두 ${n.bossName}의 무리가 사방에서 밀려온다.`:`${d.sect} ${d.name}, 동이 틀 때까지 이 자리를 지켜 내라.`}),b=e==="ch01"||!!(Le(`${e}_2`)||Le(`${e}_3`));let f=0;function x(S,T,C){Je(()=>{if(!T||!T.isConnected)return;const $=Le(C);if(!$||T.querySelector("img"))return;const v=document.createElement("img");v.className="u1-story-photo",v.alt="",v.decoding="async",v.onload=()=>{v.classList.add("loaded"),S?.classList.add("has-story-photo")},v.onerror=()=>v.remove(),v.src=$,T.appendChild(v)})}function y(){const S=h.map((j,W)=>`<div class="u1-story-prog-seg"><div class="u1-story-prog-fill ${W===0?"active":""}" data-seg="${W}"></div></div>`).join("");s.innerHTML=`
      <div
        class="u1-screen u1-story-screen is-single-art"
        style="--sect-color:${i(c)};--sect-glow:${u};--sect-contrast:${p}"
      >
        <div class="u1-story-stage" data-action="advance">
          <div class="u1-story-kenburns single-art" data-ref="kenBurns">
            ${oi(0,c)}
          </div>
          <div class="u1-story-disciple-wrap u1-story-disciple-hidden" data-ref="discipleWrap">
            ${me(d.id??t,c,d.secondaryColor,"hero",d.name,!1)}
          </div>
          <div class="u1-story-vignette"></div>
        </div>

        <header class="u1-story-top">
          <div class="u1-story-progress">${S}</div>
          <div class="u1-story-top-row">
            <span class="u1-story-chapter-tag">${n.order}장 · ${i(n.name)}</span>
            <button type="button" class="u1-btn u1-btn-glass u1-story-skip" data-action="skip">
              ${i(r("ui.story.skip"))}
            </button>
          </div>
        </header>

        <footer class="u1-story-band" data-action="advance">
          <div class="u1-story-band-meta">
            <span class="u1-story-step-num" data-ref="stepNum">1 / ${h.length}</span>
            <span class="u1-story-tap-hint" data-ref="tapHint">${i(r("ui.story.tapToNext"))}</span>
          </div>
          <p class="u1-story-text" data-ref="storyText">${i(h[0])}</p>
          <div data-ref="beginSlot"></div>
        </footer>
      </div>
    `,Ce(s);const T=s.querySelector(".u1-story-stage"),C=s.querySelector('[data-ref="kenBurns"]');x(T,C,`${e}_1`);const E=s.querySelector('[data-ref="stepNum"]'),$=s.querySelector('[data-ref="tapHint"]'),v=s.querySelector('[data-ref="storyText"]'),w=s.querySelector('[data-ref="beginSlot"]'),R=s.querySelector('[data-ref="discipleWrap"]'),P=s.querySelectorAll("[data-seg]"),G=()=>{const j=f===h.length-1;P.forEach((W,Z)=>{W.classList.toggle("done",Z<f),W.classList.toggle("active",Z===f)}),E&&(E.textContent=`${f+1} / ${h.length}`),$&&($.textContent=r(j?"ui.story.begin":"ui.story.tapToNext")),v&&(v.classList.remove("u1-story-line-enter"),v.offsetWidth,v.textContent=h[f],v.classList.add("u1-story-line-enter")),R&&R.classList.toggle("u1-story-disciple-hidden",!j),w&&(w.innerHTML=j?`<button type="button" class="u1-btn u1-btn-cta" style="width:100%;margin-top:10px" data-action="next">
               <span>${i(r("ui.story.begin"))}</span>
             </button>`:"",w.querySelector('[data-action="next"]')?.addEventListener("click",W=>{W.stopPropagation(),o.onComplete()}))},I=()=>{f<h.length-1?(f+=1,G()):o.onComplete()};s.querySelector('[data-action="skip"]')?.addEventListener("click",j=>{j.stopPropagation(),o.onSkip()}),s.querySelectorAll('[data-action="advance"]').forEach(j=>{j.addEventListener("click",I)})}function k(){const S=`${e}_${f+1}`,T=f===h.length-1,C=h.map((R,P)=>`<div class="u1-story-prog-seg"><div class="u1-story-prog-fill ${P<f?"done":P===f?"active":""}"></div></div>`).join(""),E=f===2?`<div class="u1-story-disciple-wrap">${me(d.id??t,c,d.secondaryColor,"hero",d.name,!1)}</div>`:"";s.innerHTML=`
      <div
        class="u1-screen u1-story-screen"
        style="--sect-color:${i(c)};--sect-glow:${u};--sect-contrast:${p}"
      >
        <div class="u1-story-stage" data-action="advance">
          <div class="u1-story-kenburns" data-ref="kenBurns">
            ${oi(f,c)}
          </div>
          ${E}
          <div class="u1-story-vignette"></div>
        </div>

        <header class="u1-story-top">
          <div class="u1-story-progress">${C}</div>
          <div class="u1-story-top-row">
            <span class="u1-story-chapter-tag">${n.order}장 · ${i(n.name)}</span>
            <button type="button" class="u1-btn u1-btn-glass u1-story-skip" data-action="skip">
              ${i(r("ui.story.skip"))}
            </button>
          </div>
        </header>

        <footer class="u1-story-band" data-action="advance">
          <div class="u1-story-band-meta">
            <span class="u1-story-step-num">${f+1} / ${h.length}</span>
            <span class="u1-story-tap-hint">${i(r(T?"ui.story.begin":"ui.story.tapToNext"))}</span>
          </div>
          <p class="u1-story-text">${i(h[f])}</p>
          ${T?`<button type="button" class="u1-btn u1-btn-cta" style="width:100%;margin-top:10px" data-action="next">
                   <span>${i(r("ui.story.begin"))}</span>
                 </button>`:""}
        </footer>
      </div>
    `,Ce(s);const $=s.querySelector(".u1-story-stage"),v=s.querySelector('[data-ref="kenBurns"]');x($,v,S);const w=()=>{f<h.length-1?(f+=1,k()):o.onComplete()};s.querySelector('[data-action="skip"]')?.addEventListener("click",R=>{R.stopPropagation(),o.onSkip()}),s.querySelector('[data-action="next"]')?.addEventListener("click",R=>{R.stopPropagation(),w()}),s.querySelectorAll('[data-action="advance"]').forEach(R=>{R.addEventListener("click",w)})}b?k():y()}const ri="gupa-u1-styles",li="gupa-u1-fonts",ci="gupa-u1-pretendard";function Gn(){if(typeof document>"u")return;if(!document.getElementById(ci)){const t=document.createElement("link");t.id=ci,t.rel="stylesheet",t.href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css",document.head.appendChild(t)}if(!document.getElementById(li)){const t=document.createElement("link");t.id=li,t.rel="stylesheet",t.href="https://fonts.googleapis.com/css2?family=Yeon+Sung&display=swap",document.head.appendChild(t)}const s=document.getElementById(ri);if(s){s.textContent=di;return}const e=document.createElement("style");e.id=ri,e.textContent=di,document.head.appendChild(e)}const di=`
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
`;function Kn(s,e,t,a,r,o,n){const d=qi(e,t),c=Nt(),u=!!e.dailyRecords[c.dateKey]?.cleared,p=!Ci()&&!kn(),h=xa(),b=o?.serverLabel??a("ui.auth.serverLabel"),f=o?.buildVersion??"v0.1",x=window.__GUPA_BUILD_INFO__?.buildLabel||"",y=n||e.profile?.nickname||"",k=!e.settings.muted&&e.settings.bgmEnabled!==!1,S=!e.settings.muted&&e.settings.sfxEnabled!==!1,T=p?`
      <div class="u1-install-hint-bar" data-ref="installHint">
        <button type="button" class="u1-install-hint-main" data-action="install-hint" ${h?"":'aria-label="홈 화면에 추가 안내"'}>
          ${L("download",13)}
          <span>${i(a(h?"ui.pwa.installHintPrompt":"ui.pwa.installHintManual"))}</span>
          ${h?`<em class="u1-install-hint-pill">${i(a("ui.pwa.installNow"))}</em>`:""}
        </button>
        <button type="button" class="u1-install-hint-close" data-action="dismiss-install" aria-label="${i(a("ui.common.close"))}">×</button>
      </div>
    `:"";s.innerHTML=`
    <div class="u1-screen u1-title-screen">
      ${Ms()}
      <div class="u1-title-photo-slot" data-ref="titlePhotoSlot"></div>
      <div class="u1-title-scrim" aria-hidden="true"></div>

      <div class="u1-title-top-actions">
        <div class="u1-title-ver-corner" aria-label="판본과 서버와 닉네임">
          <div class="u1-title-ver-line">
            <span class="u1-title-ver-num u1-tabular-num">${i(f)}</span>
            ${b?`<span class="u1-test-server-badge compact">${i(b)}</span>`:""}
          </div>
          ${x?`<div class="u1-title-build-label u1-tabular-num">${i(x)}</div>`:""}
          ${y?`<button type="button" class="u1-title-nick-pill" data-action="settings" aria-label="닉네임">${i(y)}</button>`:""}
        </div>
        <div class="u1-title-top-right-col">
          <div class="u1-title-top-right-btns">
            <button type="button" class="u1-title-ranking-btn" data-action="ranking">
              ${L("trophy",14)}
              <span>${i(a("ui.ranking.title"))}</span>
            </button>
            <button type="button" class="u1-daily-pill-btn ${u?"done":""}" data-action="daily">
              ${L(u?"check":"ultimate",14)}
              <span>${i(a("ui.daily.titleChip"))}</span>
            </button>
          </div>
          <div class="u1-quick-audio-row" role="group" aria-label="도움말과 빠른 소리 켬 끔">
            <button
              type="button"
              class="u1-quick-help-pill"
              data-action="help"
              aria-label="${i(a("ui.settings.openHelp"))}"
            ><span class="u1-help-q-dot" aria-hidden="true">?</span><span>${i(a("ui.settings.openHelp"))}</span></button>
            <button
              type="button"
              class="u1-quick-audio-btn ${k?"":"off"}"
              data-action="toggle-bgm"
              aria-pressed="${k}"
              aria-label="${i(`${a("ui.audio.bgmLabel")} ${a(k?"ui.audio.stateOn":"ui.audio.stateOff")}`)}"
              title="${i(a("ui.audio.bgmLabel"))}"
            >${L(k?"musicOn":"musicOff",16)}</button>
            <button
              type="button"
              class="u1-quick-audio-btn ${S?"":"off"}"
              data-action="toggle-sfx"
              aria-pressed="${S}"
              aria-label="${i(`${a("ui.audio.sfxLabel")} ${a(S?"ui.audio.stateOn":"ui.audio.stateOff")}`)}"
              title="${i(a("ui.audio.sfxLabel"))}"
            >${L(S?"sfxOn":"sfxOff",16)}</button>
          </div>
        </div>
      </div>

      <div class="u1-title-hero">
        <div class="u1-title-seal-mark">${i(a("ui.game.sealText"))}</div>
        <h1 class="u1-title-logo-main">${i(a("ui.game.titleMain"))}</h1>
        <div class="u1-title-logo-sub">${i(a("ui.game.titleSub"))}</div>
        <p class="u1-title-tagline">${i(a("ui.game.tagline"))}</p>
      </div>

      <div class="u1-title-lower">
        ${T}
        <button type="button" class="u1-btn u1-btn-cta u1-title-start-btn" data-action="start">
          ${L("play",20)}
          <span>${i(a("ui.title.start"))}</span>
        </button>

        <nav class="u1-dock" aria-label="주 메뉴">
          <button type="button" class="u1-dock-item active" data-action="start">
            ${L("plumSword",20)}
            <span>${i(a("ui.title.tabPlay"))}</span>
          </button>
          <button type="button" class="u1-dock-item" data-action="training">
            ${L("training",20)}
            <span>${i(a("ui.title.training"))}</span>
            ${d?'<span class="u1-dock-badge" aria-label="강화 가능"></span>':""}
          </button>
          <button type="button" class="u1-dock-item" data-action="records">
            ${L("records",20)}
            <span>${i(a("ui.title.records"))}</span>
          </button>
          <button type="button" class="u1-dock-item" data-action="settings">
            ${L("settings",20)}
            <span>${i(a("ui.title.settings"))}</span>
          </button>
        </nav>
      </div>
    </div>
  `;const C=s.querySelector('[data-ref="titlePhotoSlot"]');Je(()=>{if(!C||!C.isConnected)return;const $=Le("title");if(!$||C.querySelector("img"))return;const v=document.createElement("img");v.className="u1-title-bg-photo",v.alt="",v.decoding="async",v.onload=()=>v.classList.add("loaded"),v.onerror=()=>v.remove(),v.src=$,C.appendChild(v)}),s.querySelectorAll('[data-action="start"]').forEach($=>{$.addEventListener("click",r.onStart)}),s.querySelector('[data-action="training"]')?.addEventListener("click",r.onTraining),s.querySelector('[data-action="records"]')?.addEventListener("click",r.onRecords),s.querySelector('[data-action="ranking"]')?.addEventListener("click",r.onRanking),s.querySelector('[data-action="daily"]')?.addEventListener("click",r.onDaily),s.querySelector('[data-action="help"]')?.addEventListener("click",()=>r.onHelp?.()),s.querySelector('[data-action="toggle-bgm"]')?.addEventListener("click",()=>r.onToggleBgm?.()),s.querySelector('[data-action="toggle-sfx"]')?.addEventListener("click",()=>r.onToggleSfx?.()),s.querySelectorAll('[data-action="settings"]').forEach($=>{$.addEventListener("click",r.onSettings)}),s.querySelector('[data-action="dismiss-install"]')?.addEventListener("click",()=>{ma(),s.querySelector('[data-ref="installHint"]')?.remove()}),s.querySelector('[data-action="install-hint"]')?.addEventListener("click",()=>{xa()?Ti().then($=>{$==="accepted"&&(ma(),s.querySelector('[data-ref="installHint"]')?.remove())}):r.onSettings()})}function Vn(s,e,t,a,r,o,n,d){ie("training");const c=ya(t),u=Oi(e,t),p=c.map(h=>{const b=ka(e,h.id),f=b>=h.maxLevel,x=ui(h,b),y=Hi(e,h),k=r===h.id,S=!f&&!y&&x!==null?Math.max(1,x-e.silver):0;let T="";for(let v=0;v<h.maxLevel;v+=1)T+=`<span class="u1-upg-seg ${v<b?"filled":""}"></span>`;const C=f?"max":y?"ready":"cant",E=f?o("ui.common.max"):`${H(x??0)}${o("ui.common.silverUnit")}`,$=f?"":y?`<span class="u1-upg-buy-tag">+${i(o("ui.training.buy"))}</span>`:`<span class="u1-upg-deficit">${i(o("ui.training.shortBy",{diff:H(S)}))}</span>`;return`
        <button
          type="button"
          class="u1-upg-card ${f?"maxed":y?"affordable":"unaffordable"} ${k?"u1-upg-just-bought":""}"
          data-upgrade-id="${i(h.id)}"
          ${f||!y?'aria-disabled="true"':""}
        >
          <div class="u1-upg-top">
            <div class="u1-upg-icon">${L(h.id,18)}</div>
            <div style="min-width:0;flex:1">
              <div class="u1-upg-name">${i(h.name)}</div>
              <div class="u1-upg-desc">${i(St(h.desc??""))}</div>
            </div>
          </div>
          <div class="u1-upg-bars">${T}</div>
          <div class="u1-upg-foot">
            <span class="u1-upg-lv">${b}/${h.maxLevel}</span>
            <div class="u1-upg-price-col">
              <span class="u1-upg-price ${C}">${i(E)}</span>
              ${$}
            </div>
          </div>
        </button>
      `}).join("");if(s.innerHTML=`
    <div class="u1-screen u1-modern-bg">
      <header class="u1-topbar">
        <button type="button" class="u1-icon-circle-btn" data-action="back" aria-label="${i(o("ui.common.back"))}">
          ${L("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${i(o("ui.training.heading"))}</div>
          <div class="u1-topbar-sub">${i(o("ui.training.subheading"))}</div>
        </div>
        <span class="u1-silver-chip">${L("silver",14)} <span class="u1-tabular-num" data-ref="trainingSilverVal">${H(e.silver)}${i(o("ui.common.silverUnit"))}</span></span>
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
          <span>${i(a?o("ui.training.refundConfirm"):`${o("ui.training.refund")} (${H(u)}${o("ui.common.silverUnit")})`)}</span>
        </button>
      </footer>
    </div>
  `,typeof d=="number"&&d!==e.silver){const h=s.querySelector('[data-ref="trainingSilverVal"]');if(h){const b=o("ui.common.silverUnit");ge({el:h,from:d,to:e.silver,durationMs:420,format:f=>`${H(Math.round(f))}${b}`,scope:"training",popOnFinish:!0,sound:"confirmOnly"})}}s.querySelectorAll("[data-upgrade-id]").forEach(h=>{h.addEventListener("click",()=>{const b=h.dataset.upgradeId,f=c.find(x=>x.id===b);f&&n.onPurchase(f)})}),s.querySelector('[data-action="back"]')?.addEventListener("click",n.onBack),s.querySelector('[data-action="refund"]')?.addEventListener("click",()=>{u>0&&n.onRefundAll()})}const Wn=[{sec:1,id:"grunt"},{sec:30,id:"wolf"},{sec:90,id:"jiangshi"},{sec:180,id:"archer"},{sec:240,id:"bomber"},{sec:300,id:"shield"},{sec:390,id:"assassin"},{sec:480,id:"shaman"}];function Zn(s,e){Gn(),yn(),vi();const t=e.getData(),a=zs(t.texts),r=Bs(s,a),o=_i();let n=o.data;const d=new Ji(Xi(t),n.profile?.nickname);let c="title",u=!1,p=e.getRunState(),h=null,b="",f=!1,x=0,y=null,k=null,S="",T=null,C=null,E=null,$=null,v=null,w="",R=!1,P=0,G=0,I=null,j=null,W=null,Z,J=null;try{const l=new URLSearchParams(window.location.search).get("input");(l==="touch"||l==="keyboard")&&(J=l)}catch{J=null}function le(){return J==="touch"?!1:J==="keyboard"?!0:!(typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches&&!window.matchMedia("(pointer: fine)").matches)}let ce=le();function ae(){v!==null&&(window.clearTimeout(v),v=null),w="",O.el.classList.remove("cinematic-hide")}function se(l){return typeof l.resultRevealDelayMs=="number"?Math.max(0,l.resultRevealDelayMs):0}const q=[];let _=null;const ee=new Map;function F(){return!!window.__game}const B=document.createElement("div");B.className="u1-root",s.innerHTML="",s.appendChild(B),B.addEventListener("pointerdown",l=>{l.pointerType==="touch"&&J!=="keyboard"&&Lt(!1);const g=l.target;g&&g.closest("button:not(:disabled)")&&Ga(n.settings.vibration,10)});const m=document.createElement("div");m.style.cssText="position:absolute;inset:0;pointer-events:none;",B.appendChild(m);const N=document.createElement("div");N.className="u1-hurt-vignette",B.appendChild(N);function K(){let l="";try{l=new URLSearchParams(window.location.search).get("rule")??""}catch{l=""}const g=k?.ruleId||p?.dailyRuleId||l;return g==="noDash"||g==="no_dash"||p!==null&&p.dash.maxCharges<=0}const O=new rn(a,{onPause:()=>e.setPaused(!0),onDash:()=>{K()||(V.getActiveTip()==="dash"&&Q("dash"),e.triggerDash())},onUltimate:()=>{O.setFirstUltHighlight(!1),V.getActiveTip()==="ultimate"&&Q("ultimate"),e.triggerUltimate()},onBossAppear:l=>Ai(l)});O.setGameData(t),O.el.style.display="none",B.appendChild(O.el);const ke=new cn(a,{onChoose:l=>{V.getActiveTip()==="levelUp"&&Q("levelUp"),e.chooseLevelUp(l)},onReroll:()=>e.rerollLevelUp(),onBanish:l=>e.banishLevelUp(l),onOpenPowerHelp:()=>oe.open(n,t,"power")});B.appendChild(ke.el);const V=new mn(a,{onDismissTip:l=>Q(l),onDismissAll:()=>{n={...n,onboarding:{...n.onboarding,dismissedAll:!0}},re(n)}});B.appendChild(V.el);const ne=new xn(a,{onResume:()=>e.setPaused(!1),onOpenSettings:()=>de.open(n.settings,!1),onOpenHelp:l=>oe.open(n,t,l),onToggleBgm:()=>dt(),onToggleSfx:()=>ut(),onAbandon:()=>{ne.hide(),V.hide(),Ue(),k=null,O.setDailyRule(null),e.endRun("abandon")}});B.appendChild(ne.el);const fe=new Tn(a,{onClose:()=>fe.close(),onClaimAchievement:l=>{const g=ds(n,l);return g?(n=g,re(n),we(`${l.name} 보상 수령!`),n):null},onStartDaily:l=>{k=l,gt(l.characterId,l.stageId,l.difficultyId,l.seed)},onQuickPlay:()=>{x=0,c="characters",Y()},onOpenMastery:()=>{ve.open(n,t,n.selectedCharacterId)}});B.appendChild(fe.el);const ve=new fn(a,()=>ve.close());B.appendChild(ve.el);const oe=new Us(a,()=>oe.close());B.appendChild(oe.el);const ye=new Cn(a,{onClose:()=>ye.close(),onStartPlay:()=>{x=0,c="characters",Y()}});B.appendChild(ye.el);function De(){return n.profile?.nickname||d.getSession().displayName}function ct(l){n={...n,profile:{nickname:l,updatedAt:Date.now()}},re(n),ye.refresh(n,l),(c==="title"||c==="result")&&Y()}function ze(l){const g=Be(l),D=Ki(g);e.applySettings({...D,reduceFlash:g.reduceFlash||g.bloodEffect===!1});const M=window.__game,A=!g.muted&&g.bgmEnabled,U=!g.muted&&g.sfxEnabled;M?.setBgmEnabled?.(A),M?.setSfxEnabled?.(U),M?.audio?.setBgmEnabled?.(A),M?.audio?.setSfxEnabled?.(U)}function _e(l){const g=Be(l);n={...n,settings:g},re(n),Ee(g),ze(g),ne.refreshAudio(g),de.isOpenModal()&&de.syncSettings(g),c==="title"&&Y()}function dt(){const l=Be(n.settings),g=l.muted?!0:!l.bgmEnabled;_e({...l,muted:!1,bgmEnabled:g}),we(a(g?"ui.audio.bgmOnToast":"ui.audio.bgmOffToast"))}function ut(){const l=Be(n.settings),g=l.muted?!0:!l.sfxEnabled;_e({...l,muted:!1,sfxEnabled:g}),we(a(g?"ui.audio.sfxOnToast":"ui.audio.sfxOffToast"))}function Et(){const l=Be(n.settings),g=!l.muted;_e({...l,muted:g}),we(a(g?"ui.audio.muteOnToast":"ui.audio.muteOffToast"))}const de=new jn(a,{onChange:l=>{const g=Be(l);n={...n,settings:g},re(n),Ee(g),ze(g),ne.refreshAudio(g),c==="title"&&Y()},onExportSave:()=>Ui(n),onImportSave:l=>{const g=ji(l);return g?(n=g,n.profile?.nickname&&d.setNickname(n.profile.nickname),Ee(n.settings),ze(n.settings),Y(),!0):!1},onResetSave:()=>{n=Fi(),Ee(n.settings),ze(n.settings),we(a("ui.settings.resetDone")),de.close(),Y()},onOpenHelp:l=>{de.close(),oe.open(n,t,l)},onLinkGoogle:async()=>{const l=await d.linkGuestToGoogle(),g=l.message||(l.ok?a("ui.settings.accountLinkedBadge"):a("ui.auth.errRetry"));return we(g),l.ok&&c==="title"&&Y(),{ok:l.ok,message:g}},onSignOut:async()=>{await d.signOut(),we(a("ui.settings.signedOutToast")),c==="title"&&Y()},onChangeNickname:async l=>{const g=await d.setNickname(l);return g.ok&&g.nickname&&ct(g.nickname),g},onRedeemCoupon:async l=>{const g=await bi(l);if(g.ok){const D=$a(g);let M=0;for(const A of D)(A.type==="silver"||A.type==="gold")&&(M+=Math.max(0,Math.floor(A.amount)));M>0&&(n={...n,silver:n.silver+M,stats:{...n.stats,totalSilverEarned:n.stats.totalSilverEarned+M},updatedAt:Date.now()},re(n),c==="training"&&Y()),we(a("ui.coupon.rewardTitle"))}return g},getAuthInfo:()=>({session:d.getSession(),config:d.getConfig()}),onClose:()=>de.close()});B.appendChild(de.el);const Ne=new hn(d,a,{onEnteredAsGuest:l=>{ct(l)},onNotice:l=>we(l)});B.appendChild(Ne.el);const qe=Ts(B,a,n.settings.reduceFlash),Te=new As(a);B.appendChild(Te.el);const ue=document.createElement("div");ue.className="u1-banner-slot",ue.style.display="none",B.appendChild(ue);const tt=new vs(a);B.appendChild(tt.el);function Lt(l){ce=l,B.classList.toggle("u1-kbd-mode",l),B.classList.toggle("u1-touch-mode",!l),V.setKeyboardMode(l)}function Fe(l){const g=n.selectedCompanionId??null;if(!g||g===l)return null;const D=t.characters[g]??X[g];return D&&(_t()||Pe(n,g,D))?g:null}function z(l,g){const D=Date.now();if(D-G<3200)return;const M=window.__game?.stats?.();let A=l||M?.companionId||null;if(!A&&g){for(const[Ge,it]of Object.entries({...X,...t.characters}))if(it.name&&g.includes(it.name)||it.sect&&g.includes(it.sect)){A=Ge;break}}if(!A)try{const Ge=new URLSearchParams(window.location.search);A=Ge.get("companion")||Ge.get("ally")||n.selectedCompanionId||null}catch{A=n.selectedCompanionId||null}if(!A)return;const U=t.characters[A]??X[A];if(!U)return;G=D;const te=t.skills[U.ultimate]?.name||rt[U.ultimate]||"합격 지원",Oe=a("ui.companion.alertJoined",{name:te});O.showCompanionAlert(A,U.sect,U.name,U.color,U.secondaryColor??"#1a1e2e",Oe,3400)}function Q(l){l==="ultimate"&&O.setFirstUltHighlight(!1),V.hide(),!n.onboarding.seenTips.includes(l)&&(n={...n,onboarding:{...n.onboarding,seenTips:[...n.onboarding.seenTips,l]}},re(n))}function pe(l){n.onboarding.seenTips.includes(l)||(n={...n,onboarding:{...n.onboarding,seenTips:[...n.onboarding.seenTips,l]}},re(n))}function Ee(l){O.setLeftHandMode(l.leftHandMode),V.setLeftHandMode(l.leftHandMode),B.classList.toggle("reduce-motion",l.reduceFlash),B.classList.toggle("blood-off",l.bloodEffect===!1),document.documentElement.dataset.bloodEffect=l.bloodEffect===!1?"0":"1",qe.setReduceMotion(l.reduceFlash),Vs({reduceMotion:l.reduceFlash,lowSpec:l.quality==="low",muted:l.muted||l.sfxEnabled===!1,sfxVolume:Math.max(0,Math.min(1,l.sfxVolume*l.masterVolume))}),B.classList.toggle("u1-text-large",l.textScale==="large"),B.classList.toggle("u1-text-xlarge",l.textScale==="xlarge");const g=va.find(D=>D.id===l.colorblindEnemyRim)??va[0];B.style.setProperty("--enemy-rim-color",g.hex),document.documentElement.dataset.enemyRim=g.id,document.documentElement.dataset.quality=l.quality,document.documentElement.dataset.swipeDash=l.swipeDashEnabled?"1":"0",document.documentElement.dataset.swipeDashSensitivity=l.swipeDashSensitivity,document.documentElement.style.setProperty("--enemy-rim-color",g.hex)}function pt(){C!==null&&(window.clearTimeout(C),C=null),E!==null&&(window.clearTimeout(E),E=null)}function je(){Ue()}function Ue(){pt(),q.length=0,_=null,ue.innerHTML="",ue.style.display="none",tt.hide()}function Ca(){if(_!==null||E!==null)return;const l=q.shift();if(!l){ue.innerHTML="",ue.style.display="none";return}if(c==="playing"&&(p?.phase==="paused"||p?.phase==="levelUp")){q.length=0,ue.innerHTML="",ue.style.display="none";return}if(_=l.key,B.classList.toggle("in-combat",c==="playing"),B.classList.toggle("has-top-banner",O.hasTopBanner()),B.classList.toggle("has-perf-chip",O.hasPerfChip()),l.kind==="bossEntry"){const g=l.boss.introLine?`<div class="u1-boss-entry-quote">“${i(l.boss.introLine)}”</div>`:"";ue.innerHTML=`
        <div class="u1-boss-entry-banner u1-banner-capped" role="status">
          <div class="u1-boss-entry-tag">${i(a("ui.hud.bossTag"))}</div>
          <div class="u1-boss-entry-name">${i(l.boss.name)}</div>
          ${g}
        </div>
      `}else l.kind==="cutin"?(l.sectColor&&Ut(l.sectColor),ue.innerHTML=`
        <div class="u1-cutin-banner u1-banner-capped" role="status">
          <div class="u1-cutin-tag">${i(l.tag)}</div>
          <div class="u1-cutin-name">${i(l.name)}</div>
        </div>
      `):ue.innerHTML=`
        <div class="u1-toast u1-toast-queued" role="status">${i(l.text)}</div>
      `;ue.style.display="flex",C=window.setTimeout(()=>{C=null,_=null,ue.innerHTML="",ue.style.display="none",q.length>0&&(E=window.setTimeout(()=>{E=null,Ca()},120))},l.durationMs)}function Ta(l){const g=Date.now(),D=ee.get(l.key)??0;if(g-D<2500||_===l.key||q.some(A=>A.key===l.key))return;if(ee.set(l.key,g),q.length>=3){let A=q.findIndex(U=>U.priority<=l.priority);if(A<0)return;q.splice(A,1)}let M=q.length;for(let A=0;A<q.length;A+=1)if(l.priority>q[A].priority){M=A;break}q.splice(M,0,l),Ca()}function we(l){const g=l.trim();if(g&&!g.startsWith("마두 출현")&&!(F()&&g.startsWith("정예 등장"))){if(c==="playing"&&(g.includes("동행 합격")||g.includes("합격 지원"))){z(void 0,g);return}c==="playing"&&p?.defenseEvent&&(g.includes("봉화대")||g.includes("사형제")||g.includes("현판")||g.includes("결계석"))&&!g.includes("성공")&&!g.includes("실패")||c==="playing"&&(p?.phase==="paused"||p?.phase==="levelUp")||(g.includes("비급 상자")&&V.maybeShow("chest",n.onboarding)&&pe("chest"),Ta({kind:"toast",priority:1,key:`toast:${g}`,durationMs:2e3,text:g}))}}function Ai(l){pt(),q.length=0,_=null,ue.innerHTML="",ue.style.display="none",tt.show(l)}function Aa(l,g,D){D&&Ut(D),!F()&&Ta({kind:"cutin",priority:2,key:`cutin:${l}:${g}`,durationMs:950,tag:l,name:g,sectColor:D})}function Ri(){n.settings.reduceFlash||n.settings.bloodEffect===!1||(N.classList.add("active"),$!==null&&window.clearTimeout($),$=window.setTimeout(()=>{N.classList.remove("active"),$=null},150),Ga(n.settings.vibration,28))}function Ut(l){B.style.setProperty("--sect-color",l),B.style.setProperty("--sect-glow",et(l,.36)),B.style.setProperty("--sect-contrast",ot(l))}function gt(l,g,D,M){ae(),b="",h=null,S="",R=!1,P=0,G=0,I=null,ie("result"),ie("training"),ie("hud-silver"),O.resetRunTracking(),O.setDailyRule(k?{id:k.ruleId,title:k.ruleTitle}:null),Ue(),V.hide();const A=Fe(l);n={...n,selectedCharacterId:l,selectedCompanionId:A,selectedStageId:g,selectedDifficultyId:D},re(n);const U=Gi(n,t.meta);Te.show({characterId:l,companionId:A,stageId:g,difficultyId:D,data:t,onRetry:()=>gt(l,g,D,M)}),c="playing",m.innerHTML="",O.el.style.display="flex",e.startRun({characterId:l,companionId:A,stageId:g,difficultyId:D,metaBonuses:U,seed:M,dailyRuleId:k?.ruleId,dailyRuleTitle:k?.ruleTitle,dailyRuleDesc:k?.ruleDesc})}function Ra(l,g,D){k=null,n={...n,selectedCharacterId:l,selectedStageId:g,selectedDifficultyId:D},re(n),n.onboarding.seenStories.includes(g)?gt(l,g,D):(c="story",Y())}function Ia(l){n.onboarding.seenStories.includes(l)||(n={...n,onboarding:{...n.onboarding,seenStories:[...n.onboarding.seenStories,l]}},re(n))}function Ii(l){let g=!1,D=n.discoveredSkills,M=n.discoveredEvolutions,A=n.discoveredEnemies,U=n.stats.eventSuccessCounts;for(const te of l.weapons)te.id&&!D.includes(te.id)&&(D===n.discoveredSkills&&(D=[...D]),D.push(te.id),g=!0),te.evolved&&te.id&&!M.includes(te.id)&&(M===n.discoveredEvolutions&&(M=[...M]),M.push(te.id),g=!0);for(const te of l.passives)te.id&&!D.includes(te.id)&&(D===n.discoveredSkills&&(D=[...D]),D.push(te.id),g=!0);l.boss?.id&&!A.includes(l.boss.id)&&(A===n.discoveredEnemies&&(A=[...A]),A.push(l.boss.id),g=!0);for(const te of Wn)l.elapsedSec>=te.sec&&t.enemies[te.id]&&!A.includes(te.id)&&(A===n.discoveredEnemies&&(A=[...A]),A.push(te.id),g=!0);if(l.defenseEvent&&l.defenseEvent.status==="success"){const te=`${l.defenseEvent.type}:${Math.floor(l.elapsedSec/30)}`;te!==S&&(S=te,U={...U,[l.defenseEvent.type]:(U[l.defenseEvent.type]??0)+1},g=!0)}g&&(n={...n,discoveredSkills:D,discoveredEvolutions:M,discoveredEnemies:A,stats:{...n.stats,eventSuccessCounts:U}},re(n))}function Y(){if(f=!1,ie("result"),ie("training"),fe.close(),ye.close(),oe.close(),je(),Ue(),c==="playing"){m.innerHTML="",O.el.style.display="flex";return}if(O.el.style.display="none",ke.update(null),ne.hide(),V.hide(),c==="title")x=0,Kn(m,n,t.meta,a,{onStart:()=>{x=0,c="characters",Y()},onTraining:()=>{y=null,c="training",Y()},onRecords:()=>{je(),fe.open(n,t,"history")},onRanking:()=>{je(),ye.open(n,t,De(),d.getConfig(),{highlightRunId:j,prevBestRank:W})},onDaily:()=>{je(),fe.open(n,t,"daily")},onSettings:()=>{je(),de.open(n.settings,!0)},onHelp:()=>{je(),oe.open(n,t,"power")},onToggleBgm:()=>dt(),onToggleSfx:()=>ut()},d.getConfig(),De());else if(c==="characters")Rn(m,n,t,n.selectedCharacterId,x,a,{onSelectCharacter:(l,g)=>{x=g,n={...n,selectedCharacterId:l},re(n),Y()},onBack:()=>{x=0,c="title",Y()},onConfirm:l=>{x=0;const g=n.selectedCompanionId===l?null:n.selectedCompanionId??null;n={...n,selectedCharacterId:l,selectedCompanionId:g},re(n),c="stages",Y()},onQuickStart:l=>{x=0;const g=n.selectedCompanionId===l?null:n.selectedCompanionId??null;n={...n,selectedCharacterId:l,selectedCompanionId:g},re(n),c="companion",Y()},onOpenMastery:l=>{ve.open(n,t,l)},onOpenPowerHelp:()=>{oe.open(n,t,"power")}});else if(c==="companion"){const l=n.selectedCharacterId,g=Fe(l);Is(m,n,t,l,g,a,{onSelectCompanion:D=>{n={...n,selectedCompanionId:D},re(n),Y()},onBack:()=>{x=0,c="characters",Y()},onPickStage:()=>{c="stages",Y()},onStartRun:D=>{n={...n,selectedCompanionId:D},re(n),Ra(l,n.selectedStageId,n.selectedDifficultyId)}})}else if(c==="stages")qn(m,n,t,n.selectedCharacterId,n.selectedStageId,n.selectedDifficultyId,a,{onSelectStage:l=>{n={...n,selectedStageId:l},re(n),Y()},onSelectDifficulty:l=>{n={...n,selectedDifficultyId:l},re(n),Y()},onBack:()=>{x=0,c="companion",Y()},onStartRun:(l,g)=>{Ra(n.selectedCharacterId,l,g)}});else if(c==="story"){const l=n.selectedStageId,g=n.selectedCharacterId,D=n.selectedDifficultyId;Un(m,l,g,t,a,{onComplete:()=>{Ia(l),gt(g,l,D)},onSkip:()=>{Ia(l),gt(g,l,D)}})}else if(c==="training")Ct();else if(c==="result"){const l=p?.result??null;if(!l){c="title",Y();return}const g=O.getRunTelemetry(),D=window.__game?.stats?.(),M=l.companionId!==void 0?l.companionId:D&&"companionId"in D?D.companionId??null:n.selectedCompanionId??null,A={...l,companionId:M,maxCombo:l.maxCombo??g.maxCombo,damageTaken:l.damageTaken??g.damageTaken};Dn(m,A,h,n,t,a,{onRetry:()=>{ae(),b="",h=null,S="",R=!1,P=0,G=0,O.resetRunTracking(),c="playing",m.innerHTML="",O.el.style.display="flex",e.retryRun()},onTraining:()=>{k=null,O.setDailyRule(null),e.endRun("returnToTitle"),y=null,c="training",Y()},onTitle:()=>{k=null,O.setDailyRule(null),e.endRun("returnToTitle"),c="title",Y()},onRanking:()=>{ye.open(n,t,De(),d.getConfig(),{highlightRunId:j,prevBestRank:W})}},De(),I)}else if(c==="ending"){const l=!!p?.result;qs(m,a,{onGoResult:l?()=>{c="result",Y()}:void 0,onGoTitle:()=>{k=null,O.setDailyRule(null),l&&e.endRun("returnToTitle"),c="title",Y()}},u),u=!1}}function Ct(){const l=Z;Z=void 0,Vn(m,n,t.meta,f,y,a,{onPurchase:g=>{const D=n.silver,M=Qi(n,g);if(!M){we(a("ui.training.needSilver"));return}n=M,Z=D,f=!1,y=g.id,re(n),we(a("ui.training.purchased",{name:g.name})),Ct(),T!==null&&window.clearTimeout(T),T=window.setTimeout(()=>{y=null,T=null},620)},onRefundAll:()=>{if(!f){f=!0,Ct();return}const g=n.silver;n=Wi(n,t.meta),Z=g,f=!1,y=null,re(n),we(a("ui.training.refundDone")),Ct()},onBack:()=>{ie("training"),y=null,c="title",Y()}},l)}function Bi(l){const g=V.getActiveTip();if(g==="ultimate"&&(!l.ultimate.ready||l.ultimate.gauge<100)?(O.setFirstUltHighlight(!1),V.dismissIfActive("ultimate",!0)):g==="dash"&&l.dash.charges<=0?V.dismissIfActive("dash",!0):g==="levelUp"&&l.phase!=="levelUp"&&V.dismissIfActive("levelUp",!0),n.onboarding.dismissedAll)return;if(l.phase==="levelUp"&&l.levelUp){V.maybeShow("levelUp",n.onboarding)&&pe("levelUp");return}if(l.phase!=="playing"){O.setFirstUltHighlight(!1),V.hide();return}if(!R&&l.elapsedSec<4.5&&(R=!0,n.onboarding.seenTips.includes("controlsBar")||(O.showOpeningControlBar(3e3),pe("controlsBar")),!K()&&!n.onboarding.seenTips.includes("swipeDash")&&(O.showSwipeDashGuide(ce,3e3),pe("swipeDash"))),l.ultimate.ready&&l.ultimate.gauge>=100&&!n.onboarding.seenTips.includes("ultimate")){V.getActiveTip()&&V.getActiveTip()!=="ultimate"&&V.hide(),V.maybeShow("ultimate",n.onboarding)&&(O.setFirstUltHighlight(!0),pe("ultimate"));return}if(V.getActiveTip())return;if(!n.onboarding.seenTips.includes("qiGauge")&&(l.qiReady||typeof l.qiGauge=="number"&&l.qiGauge>=85)){V.maybeShow("qiGauge",n.onboarding)&&pe("qiGauge");return}!K()&&l.dash.charges>0&&l.elapsedSec>=4&&l.elapsedSec<=25&&V.maybeShow("dash",n.onboarding)&&pe("dash")}function Tt(l){const g=l!==void 0?l:e.getRunState();if(p=g,!g)return;if(Ut(g.sectColor),g.phase==="victory"||g.phase==="defeat"){V.hide(),ke.update(null),ne.hide(),Ue();let M=!1,A=b;if(g.result){const Oe=`${g.result.characterId}:${g.result.stageId}:${Math.round(g.result.elapsedSec)}:${g.result.kills}:${g.result.silverEarned}:${g.result.victory}`;if(A=Oe,Oe!==b){b=Oe,M=!0;const Ge=k!==null,it=Ge?Math.round(g.result.silverEarned*(k.silverBonusPct/100)):0,Di=g.result.silverEarned+it,Kt=window.__game?.stats?.(),Pi=g.result.companionId!==void 0?g.result.companionId:Kt&&"companionId"in Kt?Kt.companionId??null:n.selectedCompanionId??null,za=mt(n,De(),{category:"bestTime",stageId:"all"});W=za.length>0?za.length+1:null;const Na=Vi(n,{characterId:g.result.characterId,companionId:Pi,stageId:g.result.stageId,difficultyId:g.result.difficultyId,victory:g.result.victory,elapsedSec:g.result.elapsedSec,kills:g.result.kills,silverEarned:Di,level:g.result.level,weaponIds:g.result.weapons.map(Ke=>Ke.id),passiveIds:g.result.passives.map(Ke=>Ke.id),evolvedIds:g.result.weapons.filter(Ke=>Ke.evolved).map(Ke=>Ke.id),isDaily:Ge,dailyDateKey:k?.dateKey},t.characters,t.meta);n=Na.save,j=n.bestRecords[0]?.id??null,h=Na,re(n)}}const U=g.phase==="victory"&&g.result?.stageId==="ch11",te=()=>{v=null,w="",O.el.classList.remove("cinematic-hide"),U?(u=!1,c="ending"):c="result",Y()};if(M){const Oe=se(g);if(Oe>0&&c==="playing"){ae(),w=A,O.el.classList.add("cinematic-hide"),v=window.setTimeout(()=>{w===A&&te()},Oe);return}ae(),te();return}if(v!==null)return;c!=="result"&&c!=="ending"&&te();return}if(g.phase==="idle"){c==="playing"&&(c="title",Y());return}c!=="playing"&&(c="playing",m.innerHTML="",O.el.style.display="flex"),g.phase==="playing"&&Te.isActive()&&Te.markReady(),Ii(g),g.boss&&g.boss.hp>0&&g.boss.maxHp>0?I={name:g.boss.name,hpPct:Math.max(1,Math.min(99,Math.round(g.boss.hp/g.boss.maxHp*100)))}:g.boss&&g.boss.hp<=0&&(I=null),O.update(g);const D=window.__game?.stats?.();D&&typeof D.companionStrikeCount=="number"&&(D.companionStrikeCount>P&&D.companionId?(P=D.companionStrikeCount,z(D.companionId)):D.companionStrikeCount<P&&(P=D.companionStrikeCount)),O.el.classList.toggle("cinematic-hide",g.hp<=0),B.classList.toggle("in-combat",!0),B.classList.toggle("has-top-banner",O.hasTopBanner()),B.classList.toggle("has-perf-chip",O.hasPerfChip()),g.phase==="levelUp"&&g.levelUp?(Ue(),ne.hide(),ke.update(g.levelUp,g.characterId,g.sectColor,g.weapons,g.passives,t.skills)):ke.update(null),g.phase==="paused"?(je(),Ue(),ne.show(g,t.skills,n.settings)):ne.hide(),Bi(g)}function at(l,g){if(l.length===0)return;const D=document.activeElement,M=D?l.indexOf(D):-1,A=M<0?0:(M+g+l.length)%l.length,U=l[A];U.focus(),U.scrollIntoView({block:"nearest",behavior:"smooth"})}function Ba(l){J!=="touch"&&Lt(!0);const g=document.activeElement?.tagName;if(g==="TEXTAREA"||g==="INPUT"){l.key==="Escape"&&de.isOpenModal()&&(l.preventDefault(),de.close());return}if((l.code==="KeyM"||l.key==="m"||l.key==="M")&&!l.ctrlKey&&!l.metaKey&&!l.altKey){l.preventDefault(),Et();return}if(Ne.isOpenModal()){const M=Ne.el.querySelector('[data-action="guest"]');M&&(l.key==="Enter"||l.code==="Space")&&(l.preventDefault(),M.click());return}if(ye.isOpenModal()){if(l.key==="Escape")l.preventDefault(),ye.close();else if(l.key==="ArrowLeft"||l.key==="ArrowRight"){l.preventDefault();const M=Array.from(ye.el.querySelectorAll("[data-cat]")),A=M.findIndex(U=>U.classList.contains("active"));M.length>0&&M[(Math.max(0,A)+(l.key==="ArrowRight"?1:-1)+M.length)%M.length].click()}return}if(oe.isOpenModal()){if(l.key==="Escape")l.preventDefault(),oe.close();else if(l.key==="ArrowLeft"||l.key==="ArrowRight"){l.preventDefault();const M=Array.from(oe.el.querySelectorAll("[data-help-tab]")),A=M.findIndex(U=>U.classList.contains("active"));M.length>0&&M[(Math.max(0,A)+(l.key==="ArrowRight"?1:-1)+M.length)%M.length].click()}return}if(ve.isOpenModal()){if(l.key==="Escape")l.preventDefault(),ve.close();else if(l.key==="ArrowLeft"||l.key==="ArrowRight"){l.preventDefault();const M=Array.from(ve.el.querySelectorAll("[data-mastery-char]")),A=M.findIndex(U=>U.classList.contains("active"));M.length>0&&M[(Math.max(0,A)+(l.key==="ArrowRight"?1:-1)+M.length)%M.length].click()}return}if(de.isOpenModal()){l.key==="Escape"&&(l.preventDefault(),de.close());return}if(fe.isOpenModal()){if(l.key==="Escape")l.preventDefault(),fe.close();else if(l.key==="ArrowLeft"||l.key==="ArrowRight"){l.preventDefault();const M=Array.from(fe.el.querySelectorAll("[data-hub-tab]")),A=M.findIndex(U=>U.classList.contains("active"));M.length>0&&M[(Math.max(0,A)+(l.key==="ArrowRight"?1:-1)+M.length)%M.length].click()}return}if(c==="title"){const M=Array.from(m.querySelectorAll(".u1-title-start-btn, .u1-dock-item, .u1-title-ranking-btn, .u1-daily-pill-btn"));if(l.key==="ArrowRight"||l.key==="ArrowDown")l.preventDefault(),at(M,1);else if(l.key==="ArrowLeft"||l.key==="ArrowUp")l.preventDefault(),at(M,-1);else if(l.key==="Enter"||l.code==="Space"){l.preventDefault();const A=document.activeElement;A&&M.includes(A)?A.click():m.querySelector(".u1-title-start-btn")?.click()}return}if(c==="story"){l.code==="Space"||l.key==="Enter"||l.key==="ArrowRight"?(l.preventDefault(),m.querySelector('[data-action="next"], [data-action="advance"]')?.click()):l.key==="Escape"&&(l.preventDefault(),m.querySelector('[data-action="skip"]')?.click());return}if(c==="ending"){l.code==="Space"||l.key==="Enter"||l.key==="ArrowRight"?(l.preventDefault(),m.querySelector('[data-action="next"], [data-action="advance"], [data-action="result"], [data-action="title"]')?.click()):l.key==="Escape"&&(l.preventDefault(),m.querySelector('[data-action="skip"], [data-action="title"]')?.click());return}if(c==="characters"){if(l.key==="ArrowLeft")l.preventDefault(),m.querySelector('[data-action="prev"]')?.click();else if(l.key==="ArrowRight")l.preventDefault(),m.querySelector('[data-action="next"]')?.click();else if(l.key==="Enter"||l.code==="Space"){l.preventDefault();const M=document.activeElement;M&&m.contains(M)&&M.tagName==="BUTTON"?M.click():m.querySelector('[data-action="confirm"]')?.click()}else l.key==="ArrowDown"?(l.preventDefault(),m.querySelector('[data-action="stage-pick"]')?.focus()):l.key==="m"||l.key==="M"?(l.preventDefault(),m.querySelector('[data-action="mastery"]')?.click()):l.key==="Escape"&&(l.preventDefault(),m.querySelector('[data-action="back"]')?.click());return}if(c==="companion"){const M=Array.from(m.querySelectorAll("[data-companion-id]"));if(l.key==="ArrowLeft"||l.key==="ArrowRight"){l.preventDefault();const A=M.findIndex(U=>U.classList.contains("active"));if(M.length>0){const U=M[(Math.max(0,A)+(l.key==="ArrowRight"?1:-1)+M.length)%M.length];U.click(),U.scrollIntoView({inline:"nearest",block:"nearest"})}}else l.key==="Enter"||l.code==="Space"?(l.preventDefault(),m.querySelector('[data-action="start"]')?.click()):l.key==="Escape"&&(l.preventDefault(),m.querySelector('[data-action="back"]')?.click());return}if(c==="stages"){const M=Array.from(m.querySelectorAll("[data-stage-id]")),A=Array.from(m.querySelectorAll("[data-diff-id]"));if(l.key==="ArrowDown"||l.key==="ArrowUp"){l.preventDefault();const U=M.findIndex(te=>te.getAttribute("aria-current")==="true");M.length>0&&(M[(Math.max(0,U)+(l.key==="ArrowDown"?1:-1)+M.length)%M.length].click(),window.requestAnimationFrame(()=>{m.querySelector('[aria-current="true"]')?.scrollIntoView({block:"nearest"})}))}else if(l.key==="ArrowLeft"||l.key==="ArrowRight"){l.preventDefault();const U=A.findIndex(te=>te.classList.contains("active"));A.length>0&&A[(Math.max(0,U)+(l.key==="ArrowRight"?1:-1)+A.length)%A.length].click()}else l.key==="Enter"||l.code==="Space"?(l.preventDefault(),m.querySelector('[data-action="start"]')?.click()):l.key==="Escape"&&(l.preventDefault(),m.querySelector('[data-action="back"]')?.click());return}if(c==="training"){const M=Array.from(m.querySelectorAll("[data-upgrade-id]"));if(l.key==="ArrowRight")l.preventDefault(),at(M,1);else if(l.key==="ArrowLeft")l.preventDefault(),at(M,-1);else if(l.key==="ArrowDown")l.preventDefault(),at(M,2);else if(l.key==="ArrowUp")l.preventDefault(),at(M,-2);else if(l.key==="Enter"||l.code==="Space"){const A=document.activeElement;A&&M.includes(A)&&(l.preventDefault(),A.click())}else l.key==="Escape"&&(l.preventDefault(),m.querySelector('[data-action="back"]')?.click());return}if(c==="result"){l.key==="Enter"||l.code==="Space"?(l.preventDefault(),m.querySelector('[data-action="retry"]')?.click()):l.key==="Escape"&&(l.preventDefault(),m.querySelector('[data-action="title"]')?.click());return}if(c!=="playing"||!p)return;if(ke.isOpen()&&p.levelUp){const M=Number(l.key);if(M>=1&&M<=p.levelUp.choices.length){const A=p.levelUp.choices[M-1];A&&(l.preventDefault(),V.getActiveTip()==="levelUp"&&Q("levelUp"),e.chooseLevelUp(A.id))}else(l.key==="r"||l.key==="R")&&p.levelUp.rerollsLeft>0&&(l.preventDefault(),ke.triggerRerollWithFlip());return}if(l.key==="Escape"||!F()&&(l.code==="KeyP"||l.key==="p"||l.key==="P"))l.preventDefault(),p.phase==="paused"?(de.close(),e.setPaused(!1)):p.phase==="playing"&&e.setPaused(!0);else if(p.phase==="playing")if(l.code==="Space"){if(l.preventDefault(),K())return;V.getActiveTip()==="dash"&&Q("dash"),e.triggerDash()}else(l.key==="e"||l.key==="E")&&(l.preventDefault(),O.setFirstUltHighlight(!1),V.getActiveTip()==="ultimate"&&Q("ultimate"),e.triggerUltimate())}function Da(l){l.preventDefault()}function Pa(l){const g=l.target,D=de.isOpenModal()||fe.isOpenModal()||ye.isOpenModal()||ve.isOpenModal()||oe.isOpenModal()||Ne.isOpenModal();if(c==="playing"&&!D&&p?.phase==="playing"){l.preventDefault();return}(!g||!g.closest(".u1-scroll-body, .u1-sheet-body, .u1-mastery-strip, .u1-rank-filter-bar, .u1-login-backdrop"))&&l.preventDefault()}window.addEventListener("keydown",Ba),window.addEventListener("contextmenu",Da),window.addEventListener("wheel",Pa,{passive:!1}),Lt(ce),Ee(n.settings),ze(n.settings),o.recoveredFromCorruption&&we(a("ui.settings.recoveredToast"));let Gt=null;if(e.subscribe&&(Gt=e.subscribe(l=>Tt(l))),p&&p.phase!=="idle")Tt(p);else{try{const l=new URLSearchParams(window.location.search).get("screen");l==="ending"?(u=!1,c="ending"):l==="credits"?(u=!0,c="ending"):(l==="stages"||l==="characters"||l==="companion"||l==="training"||l==="story")&&(c=l)}catch{}Y(),c==="title"&&(un()||!d.hasEnteredOnce()&&!gn())?Ne.open(pn()?"nickname":"choose"):c==="title"&&En()&&ye.open(n,t,De(),d.getConfig(),{scope:Ln()})}return{render(l){Tt(l)},openScreen(l){ae(),x=0,c=l,l==="playing"&&p?Tt(p):Y()},openSettings(l){l?de.open(n.settings,c!=="playing"):de.close()},openRecords(l="history"){fe.open(n,t,l)},notify(l){l.type==="playerHurt"?Ri():l.type==="ultimateCast"?Aa(a("ui.hud.ultimate"),l.name,l.sectColor):l.type==="evolutionAwaken"?Aa(a("ui.hud.evolutionAwaken"),l.name,l.sectColor):l.type==="companionAppear"?z(l.companionId,l.skillName||l.name):l.type==="toast"&&we(l.text)},destroy(){ie("result"),ie("ranking"),ie("training"),ie("levelup"),ie("hud-silver"),window.removeEventListener("keydown",Ba),window.removeEventListener("contextmenu",Da),window.removeEventListener("wheel",Pa),r.destroy(),tt.destroy(),qe.destroy(),Te.destroy(),Gt&&Gt(),T!==null&&window.clearTimeout(T),pt(),ae(),$!==null&&window.clearTimeout($),B.remove()}}}export{Ji as L,He as g,Zn as m,Ie as v};
