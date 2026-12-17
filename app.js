"use strict";
// Approved data: facilities and individual programmes are maintained separately.
// Official evidence checked on 2026-12-18; unknown details are deliberately omitted.
const facilities={
 kahaku:{area:"上野",facility:"国立科学博物館",indoor:true,stroller:true,diaper:true,accessUrl:"https://www.kahaku.go.jp/riyou/kannai-guide/accessibility.html"},
 kasai:{area:"葛西",facility:"葛西臨海水族園",indoor:true,stroller:true,diaper:true,accessUrl:"https://www.tokyo-zoo.net/kasai/visitor-info/infant-care/index.html"},
 water:{area:"有明",facility:"東京都水の科学館",indoor:true},
 toy:{area:"四谷",facility:"東京おもちゃ美術館",indoor:true,stroller:false,strollerNote:"入口で折りたたみ・預ける",diaper:true,accessUrl:"https://art-play.or.jp/ttm/guide/plan-baby/"},
 ueno:{area:"上野",facility:"上野恩賜公園",indoor:false},
 galax:{area:"西新井",facility:"ギャラクシティ",accessUrl:"https://www.galaxcity.jp/faq/"},
 tnm:{area:"上野",facility:"東京国立博物館",diaper:true,stroller:true,accessUrl:"https://www.tnm.jp/modules/r_free_page/index.php?id=2670&lang=ja"},
 ariake:{area:"有明",facility:"有明ガーデン"},
 hikari:{area:"練馬・光が丘",facility:"光が丘区民センター",indoor:true}
};
const records=[
 {id:"kahaku-standing",facilityId:"kahaku",name:"国立科学博物館（常設展）",category:"みる・きく",tags:"恐竜 科学 博物館",min:0,ageLabel:"年齢制限なし",adultLabel:"630円",childLabel:"高校生以下無料",freeAge:"高校生以下",booking:{state:"unknown",method:"利用案内を確認"},source:"https://www.kahaku.go.jp/riyou/nyukan-annai/"},
 {id:"kasai-aquarium",facilityId:"kasai",name:"葛西臨海水族園",category:"みる・きく",tags:"水族館 魚 ペンギン",min:0,ageLabel:"年齢制限なし",adultLabel:"700円",childLabel:"中学生250円（都内在住・在学は無料）",freeAge:"小学生以下無料",booking:{state:"unknown",method:"利用案内を確認"},source:"https://www.tokyo-zoo.net/kasai/plan_your_visit/tickets/index.html"},
 {id:"water-museum",facilityId:"water",name:"東京都水の科学館",category:"みる・きく",tags:"水 科学 博物館",adultLabel:"無料",childLabel:"無料",freeAge:"全員無料",familyFree:true,booking:{state:"unknown",method:"利用案内を確認"},source:"https://www.mizunokagaku.jp/about/"},
 {id:"toy-museum",facilityId:"toy",name:"東京おもちゃ美術館",category:"あそぶ",tags:"木のおもちゃ 室内遊び場",min:0,ageLabel:"乳児から",adultLabel:"前売1,200円／当日1,500円",childLabel:"前売900円／当日1,100円（6か月〜小学生）",freeAge:"6か月未満無料",booking:{state:"unknown",method:"前売・当日券の案内を確認"},source:"https://www.art-play.or.jp/ttm/info/"},
 {id:"ueno-park",facilityId:"ueno",name:"上野恩賜公園",category:"あそぶ",tags:"公園 のんびり 散歩",min:0,ageLabel:"年齢制限なし",adultLabel:"無料（一部施設は有料）",childLabel:"無料（一部施設は有料）",freeAge:"公園入園無料",familyFree:true,alwaysOpen:true,booking:{state:"none",method:"公園入園は予約不要"},source:"https://www.tokyo-park.or.jp/park/ueno/"},
 {id:"compass-2027-01",facilityId:"kahaku",name:"親と子のたんけんひろば コンパス",category:"あそぶ",tags:"科学 親子 恐竜",min:0,max:11,ageLabel:"0歳〜小学6年生と18歳以上の保護者（主に4〜6歳）",adultLabel:"300円＋入館料630円",childLabel:"2歳以上300円",freeAge:"0〜1歳無料・要予約",booking:{state:"scheduled",method:"事前予約",openDate:"2026-12-01",openTime:"12:00",period:"2027年1月分",expiresOn:"2027-01-31"},source:"https://web.kahaku.go.jp/learning/compass/ticket.php",extraUrl:"https://www.kahaku.go.jp/learning/compass/index.php",expiresOn:"2027-01-31"},
 {id:"galax-craft-dec",facilityId:"galax",name:"工作教室（12月の休日・祝日）",category:"つくる",tags:"工作 親子",ageLabel:"未就学児は保護者同伴",indoor:true,adultLabel:"無料",childLabel:"無料",freeAge:"全員無料",familyFree:true,dates:["2026-12-19","2026-12-20","2026-12-26","2026-12-27","2026-12-28","2026-12-29","2026-12-30","2026-12-31"],time:"10:00〜12:00／13:30〜16:00",booking:{state:"none",method:"当日参加"},source:"https://www.galaxcity.jp/future-creation-hall/event/20261231-009397.html"},
 {id:"galax-cook-jan",facilityId:"galax",name:"親子料理 大根のつかいきり",category:"あじわう",tags:"料理 食育 親子",min:2,max:4,ageLabel:"2〜4歳と保護者",indoor:true,adultLabel:"個別内訳なし",childLabel:"個別内訳なし",note:"公式の参加費：1,200円",dates:["2027-01-21"],time:"10:30〜13:00",booking:{state:"scheduled",method:"事前申込",openDate:"2026-12-19",expiresOn:"2027-01-21"},source:"https://galaxcity.jp/future-creation-hall/event/20270121-009374.html"},
 {id:"galax-exercise-jan",facilityId:"galax",name:"Let's おやこ☆ビクス",category:"あそぶ",tags:"運動 体操 親子",min:1,max:2,ageLabel:"1〜2歳と保護者",indoor:true,adultLabel:"無料",childLabel:"無料",familyFree:true,freeAge:"全員無料",dates:["2027-01-26"],time:"13:30〜14:30",booking:{state:"scheduled",method:"事前申込（開始日は電話のみ）",openDate:"2026-12-20",expiresOn:"2027-01-26"},source:"https://galaxcity.jp/future-creation-hall/event/20270126-009342.html"},
 {id:"tnm-kids",facilityId:"tnm",name:"トーハク プチ・キッズデー",category:"みる・きく",tags:"博物館 美術 赤ちゃん 親子",min:0,max:14,ageLabel:"0歳〜中学生と保護者",dates:["2026-12-20","2027-01-24","2027-02-28","2027-03-28"],adultLabel:"公式案内を確認",childLabel:"公式案内を確認",booking:{state:"unknown",method:"各催しの参加方法を確認"},source:"https://www.tnm.jp/modules/r_event/index.php?cid=15&controller=list&lang=ja"},
 {id:"fire-dezome-2027",facilityId:"ariake",name:"東京消防出初式 広報展示",category:"みる・きく",tags:"のりもの はたらくくるま 消防車 はしご車 救急車 乗車 防災",ageLabel:"乗車の年齢条件は公式確認",adultLabel:"展示無料",childLabel:"展示無料",freeAge:"展示無料（乗車条件は要確認）",familyFree:true,dates:["2027-01-06"],time:"10:00〜15:00",booking:{state:"lottery",method:"はしご車乗車は当日抽選（参加保証なし）"},note:"車両展示・はしご車乗車体験。別会場の式典とは異なります。乗車条件・写真撮影可否は公式確認。",source:"https://ariake.shopping-sumitomo-rd.com/event/6220/",extraUrl:"https://www.bousaishikai.jp/event/view/1060"},
 {id:"hikarigaoka-police-2027",facilityId:"hikari",name:"110番の日 ミニミニ警察博物館",category:"みる・きく",tags:"警察 お仕事 制服 指紋 体験",ageLabel:"制服は身長100〜140cm",adultLabel:"無料",childLabel:"無料",familyFree:true,freeAge:"全員無料",dates:["2027-01-07"],time:"10:00〜12:00",booking:{state:"none",method:"事前予約不要（指紋採取は先着50人）"},note:"制服試着・ピーポくんとの撮影。パトカー・白バイの乗車告知は未確認。",source:"https://www.keishicho.metro.tokyo.lg.jp/about_mpd/shokai/ichiran/kankatsu/hikarigaoka/about_ps/110_mini.html"}
];
const spots=records.map(r=>({...facilities[r.facilityId],checked:"2026-12-18",status:"active",...r}));
function tokyoDateKey(now=new Date()){
 const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(now);
 const value=type=>parts.find(p=>p.type===type).value;
 return value("year")+"-"+value("month")+"-"+value("day");
}
function dateChoices(today=tokyoDateKey(),count=30){
 const start=new Date(today+"T00:00:00Z");
 return Array.from({length:count},(_,i)=>{
  const d=new Date(start);d.setUTCDate(d.getUTCDate()+i);
  return {key:d.toISOString().slice(0,10),day:d.getUTCDate(),month:d.getUTCMonth()+1,weekday:d.getUTCDay()};
 });
}
function daysSince(date,today){return (Date.parse(today+"T00:00:00Z")-Date.parse(date+"T00:00:00Z"))/86400000;}
function bookingStatus(spot,now=new Date()){
 const b=spot.booking||{}, today=tokyoDateKey(now);
 if(b.state==="closed"||(b.expiresOn&&b.expiresOn<today))return {kind:"closed",label:"受付終了"};
 if(b.state==="none")return {kind:"none",label:"予約不要"};
 if(b.state==="lottery")return {kind:"lottery",label:"当日抽選・参加保証なし"};
 if(b.openDate&&(b.openDate>today||(b.openDate===today&&b.openTime&&now.getTime()<Date.parse(b.openDate+"T"+b.openTime+":00+09:00"))))return {kind:"scheduled",label:"予約開始前"};
 if(b.state==="open"&&b.confirmedAt&&Date.parse(b.confirmedAt)<=now.getTime()&&now.getTime()-Date.parse(b.confirmedAt)<=86400000)return {kind:"open",label:"受付確認済（空席は公式確認）"};
 if(b.openDate===today&&!b.openTime)return {kind:"unknown",label:"本日受付開始予定・時刻未確認"};
 return {kind:"unknown",label:b.openDate?"開始日経過・空き未確認":"予約・空き状況は公式確認"};
}
function isVisible(spot,now=new Date()){
 const today=tokyoDateKey(now);
 const age=daysSince(spot.checked,today);
 // An official URL's availability alone is not evidence that a programme is ongoing.
 if(spot.status!=="active"||!Number.isFinite(age)||age<0||age>(spot.dates||spot.booking?.openDate?7:30))return false;
 if(spot.expiresOn&&spot.expiresOn<today)return false;
 if(spot.dates&&!spot.dates.some(d=>d>=today))return false;
 return bookingStatus(spot,now).kind!=="closed";
}
function matchesDate(spot,date){
 if(!date)return true;
 if(Array.isArray(spot.dates))return spot.dates.includes(date);
 return spot.alwaysOpen===true;
}
function searchSpots(items,{query="",category="",age=null,indoor=false,stroller=false,diaper=false,ready=false,date="",now=new Date()}={}){
 const today=tokyoDateKey(now);
 const tokens=query.normalize("NFKC").toLowerCase().trim().split(/\s+/u).filter(Boolean);
 return items.filter(s=>isVisible(s,now)&&(!date||date>=today)&&matchesDate(s,date)&&(!category||s.category===category)&&(age===null||(Number.isInteger(s.min)&&age>=s.min&&(s.max===undefined||age<=s.max)))&&(!indoor||s.indoor===true)&&(!stroller||s.stroller===true)&&(!diaper||s.diaper===true)&&(!ready||["none","open"].includes(bookingStatus(s,now).kind))&&tokens.every(t=>t==="無料"?s.familyFree===true:t==="雨の日"?s.indoor===true:[s.name,s.area,s.facility,s.tags,s.category].join(" ").normalize("NFKC").toLowerCase().includes(t)));
}
function bookingAnnouncements(items,now=new Date()){
 return items.filter(s=>isVisible(s,now)&&s.booking?.openDate).sort((a,b)=>a.booking.openDate.localeCompare(b.booking.openDate)||a.id.localeCompare(b.id));
}
function jpDate(date){const [y,m,d]=date.split("-");return y+"年"+Number(m)+"月"+Number(d)+"日";}
function playHaptic(kind="select", device=typeof navigator==="undefined"?null:navigator, enabled=true){
 if(!enabled || !device || typeof device.vibrate!=="function")return false;
 const durations={select:10,deselect:6,confirm:16};
 if(!Object.prototype.hasOwnProperty.call(durations,kind))return false;
 try{return device.vibrate(durations[kind])===true;}catch{return false;}
}
if(typeof module!=="undefined") module.exports={searchSpots,spots,facilities,records,playHaptic,tokyoDateKey,dateChoices,matchesDate,isVisible,bookingStatus,bookingAnnouncements,jpDate};
if(typeof document!=="undefined"){
 const $=id=>document.getElementById(id);
 // A decorative mascot sleeps after 30 seconds without interaction.
 const heroMascot=document.querySelector(".hero-mascot");
 if(heroMascot){
  const idleMs=30000;
  let lastActivity=Date.now(),idleTimer;
  function checkMascotIdle(){
   const remaining=idleMs-(Date.now()-lastActivity);
   if(remaining>0){idleTimer=setTimeout(checkMascotIdle,remaining);return;}
   idleTimer=undefined;
   heroMascot.classList.add("is-sleeping");
  }
  function wakeMascot(){
   if(document.hidden)return;
   lastActivity=Date.now();
   heroMascot.classList.remove("is-sleeping");
   if(idleTimer===undefined)idleTimer=setTimeout(checkMascotIdle,idleMs);
  }
  ["pointerdown","pointermove","keydown","input","click","scroll"].forEach(event=>{
   document.addEventListener(event,wakeMascot,{passive:true,capture:true});
  });
  document.addEventListener("visibilitychange",()=>{
   if(!document.hidden&&Date.now()-lastActivity>=idleMs){
    clearTimeout(idleTimer);idleTimer=undefined;checkMascotIdle();
   }
  });
  idleTimer=setTimeout(checkMascotIdle,idleMs);
  const touchButton=$("mascot-touch");
  if(touchButton){
   const reduced=matchMedia("(prefers-reduced-motion: reduce)");
   const gestures=["squash","jelly","roll"];
   let nextGesture=0,playing=false,queued=false;
   function clearGesture(){
    delete heroMascot.dataset.gesture;playing=false;queued=false;
   }
   function playGesture(){
    if(reduced.matches)return;
    if(playing){queued=true;return;}
    playing=true;
    heroMascot.dataset.gesture=gestures[nextGesture];
    nextGesture=(nextGesture+1)%gestures.length;
   }
   const syncMotion=()=>{if(reduced.matches)clearGesture();};
   if(reduced.addEventListener)reduced.addEventListener("change",syncMotion);
   else if(reduced.addListener)reduced.addListener(syncMotion);
   touchButton.addEventListener("click",()=>{wakeMascot();playGesture();});
   heroMascot.addEventListener("animationend",e=>{
    if(e.target!==heroMascot||!["mascot-tap-squash","mascot-tap-jelly","mascot-manual-roll"].includes(e.animationName))return;
    const repeat=queued;clearGesture();
    if(repeat&&!heroMascot.classList.contains("is-sleeping"))playGesture();
   });
  }
 }

 const hapticPreference="kodomotto:haptics";
 let hapticEnabled=true;
 try{hapticEnabled=localStorage.getItem(hapticPreference)!=="off";}catch{}
 const hapticToggle=$("haptics-toggle");
 const supportsHaptics=typeof navigator!=="undefined" && typeof navigator.vibrate==="function";
 $("haptics-setting").hidden=!supportsHaptics;
 hapticToggle.checked=hapticEnabled;
 hapticToggle.addEventListener("change",()=>{
  hapticEnabled=hapticToggle.checked;
  try{localStorage.setItem(hapticPreference,hapticEnabled?"on":"off");}catch{}
  if(!hapticEnabled && supportsHaptics){try{navigator.vibrate(0);}catch{}}
 });
 const haptic=kind=>playHaptic(kind,undefined,hapticEnabled);
 // Keep both special experience buttons in place; only the panel below changes.
 const specialButtons=[...document.querySelectorAll(".special-group[aria-controls]")];
 specialButtons.forEach(button=>button.addEventListener("click",()=>{
  const opening=button.getAttribute("aria-expanded")!=="true";
  specialButtons.forEach(other=>{
   const expanded=opening&&other===button;
   other.setAttribute("aria-expanded",String(expanded));
   $(other.getAttribute("aria-controls")).hidden=!expanded;
  });
 }));
 const menu=$("menu"),nav=$("nav");
 menu.addEventListener("click",()=>{nav.hidden=!nav.hidden;menu.setAttribute("aria-expanded",String(!nav.hidden));});
 nav.addEventListener("click",e=>{if(e.target.closest("a")){nav.hidden=true;menu.setAttribute("aria-expanded","false");}});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!nav.hidden){nav.hidden=true;menu.setAttribute("aria-expanded","false");menu.focus();}});
 for(let i=0;i<=18;i++){const opt=document.createElement("option");opt.value=String(i);opt.textContent=i+"歳";$("age").append(opt);}
 let category="",selectedDate="";
 const modeTabs=[$("mode-category"),$("mode-date")];
 function setSearchMode(index,focus=false){
  modeTabs.forEach((tab,i)=>{
   tab.setAttribute("aria-selected",String(i===index));tab.tabIndex=i===index?0:-1;
   $(tab.getAttribute("aria-controls")).hidden=i!==index;
  });
  if(focus)modeTabs[index].focus();
 }
 modeTabs.forEach((tab,i)=>{
  tab.addEventListener("click",()=>setSearchMode(i));
  tab.addEventListener("keydown",e=>{
   if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;
   e.preventDefault();setSearchMode(e.key==="Home"?0:e.key==="End"?1:1-i,true);
  });
 });
 function updateConditionSummary(){
  $("category-dot").hidden=!category;$("date-dot").hidden=!selectedDate;
  const summary=$("active-search-conditions");summary.replaceChildren();
  const add=(label,clear)=>{
   const b=document.createElement("button");b.type="button";b.className="condition-chip";b.textContent=label+" ×";b.setAttribute("aria-label",label+"の条件を解除");
   b.addEventListener("click",()=>{haptic("deselect");clear();render();});summary.append(b);
  };
  if(category)add(category,()=>{category="";});
  if(selectedDate){const d=days.find(d=>d.key===selectedDate);if(d)add(d.month+"月"+d.day+"日",()=>{selectedDate="";});}
  summary.hidden=!category&&!selectedDate;
 }
 const days=dateChoices();
 const dateStrip=$("date-scroll");
 const dayNames=["日","月","火","水","木","金","土"];
 const dateButtons=[];
 function makeDateButton(key,top,bottom,weekday,accessible){
  const b=document.createElement("button");b.type="button";b.className="date-button";
  b.dataset.date=key;b.dataset.weekday=String(weekday);b.setAttribute("aria-label",accessible);
  const a=document.createElement("strong");a.textContent=top;
  const c=document.createElement("small");c.textContent=bottom;b.append(a,c);
  b.addEventListener("click",()=>{const next=selectedDate===key?"":key;haptic(next?"select":"deselect");selectedDate=next;render();});
  dateStrip.append(b);dateButtons.push(b);
 }
 makeDateButton("","すべて","日付指定なし",-1,"すべての日付");
 days.forEach((d,i)=>makeDateButton(d.key,i===0?"今日":String(d.day),dayNames[d.weekday],d.weekday,d.key+" "+dayNames[d.weekday]+"曜日"+(i===0?" 今日":"")));
 function updateDateSelection(){
  dateButtons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.date===selectedDate)));
 }

 const categoryButtons=[...document.querySelectorAll(".category[data-category]")];
 // Reuse the category illustration as a static miniature, never a separate emoji.
 const categoryIcons=new Map(categoryButtons.map(b=>[b.dataset.category,b.querySelector("svg")]));
 function categoryPill(name){
  const pill=document.createElement("span");pill.className="pill";pill.dataset.category=name;
  const source=categoryIcons.get(name);
  if(source){
   const icon=source.cloneNode(true);
   icon.querySelectorAll("[class]").forEach(el=>el.removeAttribute("class"));
   icon.setAttribute("class","pill-icon");
   icon.setAttribute("aria-hidden","true");icon.setAttribute("focusable","false");
   const iconWrap=document.createElement("span");iconWrap.className="pill-icon-wrap";iconWrap.append(icon);pill.append(iconWrap);
  }
  const label=document.createElement("span");label.textContent=name;pill.append(label);return pill;
 }
 
 // Original monochrome pictograms; the accompanying text carries the meaning.
 const infoIcons={
  pin:'<path fill-rule="evenodd" d="M12 2a8 8 0 0 0-8 8c0 5 6 10 8 12 2-2 8-7 8-12a8 8 0 0 0-8-8Zm0 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/>',
  adult:'<circle cx="12" cy="4.1" r="3"/><path d="M9 8.5h6a3 3 0 0 1 3 3V16h-2.5v6.5h-3V16h-1v6.5h-3V16H6v-4.5a3 3 0 0 1 3-3Z"/>',
  child:'<circle cx="12" cy="9" r="3.25"/><path d="M10 13.5h4a2.5 2.5 0 0 1 2.5 2.5v3h-2v3.5h-2V19h-1v3.5h-2V19h-2v-3a2.5 2.5 0 0 1 2.5-2.5Z"/>',
  free:'<path fill-rule="evenodd" d="M3 3h10l9 9-10 10-9-9V3Zm5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/>',
  family:'<circle cx="7" cy="4" r="2.8"/><circle cx="18" cy="9" r="2.5"/><path d="M4 8h6q2 0 2 2v5h-3v8H5v-8H2v-5q0-2 2-2Zm12 5h4q2 0 2 2v3h-2v5h-3v-5h-3v-3q0-2 2-2Z"/>',
  indoor:'<path fill-rule="evenodd" d="M2 10 12 2l10 8h-3v12H5V10H2Zm8 5v7h4v-7h-4Z"/>',
  outdoor:'<circle cx="12" cy="7" r="4"/><path d="m12 0 1 2h-2Zm0 14-1-2h2ZM5 7l2-1v2Zm14 0-2 1V6ZM2 21l6-9 4 5 4-3 6 7Z"/>',
  stroller:'<path d="M3 4h4l3 5h11v3q0 5-5 5h-5q-3 0-4-3L4 6H3Z"/><path d="M12 2a9 9 0 0 1 9 6h-9Z"/><circle cx="10" cy="20" r="2.5"/><circle cx="18" cy="20" r="2.5"/>',
  noStroller:'<path d="M3 4h4l3 5h11v3q0 5-5 5h-5q-3 0-4-3L4 6H3Z"/><path d="M12 2a9 9 0 0 1 9 6h-9Z"/><circle cx="10" cy="20" r="2.5"/><circle cx="18" cy="20" r="2.5"/><path d="M3 2 22 22" stroke="white" stroke-width="4"/><path d="M3 2 22 22" stroke="currentColor" stroke-width="2"/>'
 };
 function cardDetail(icon,value){
  const line=document.createElement("p");line.className="card-detail";
  const glyph=document.createElement("span");glyph.className="card-detail-icon";glyph.setAttribute("aria-hidden","true");
  glyph.innerHTML='<svg width="15" height="15" viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet" focusable="false" fill="currentColor">'+infoIcons[icon]+'</svg>';
  const label=document.createElement("span");label.textContent=value;
  line.append(glyph,label);return line;
 }
 function line(text,className="experience-line"){
  const p=document.createElement("p");p.className=className;p.textContent=text;return p;
 }
 function sourceLink(url,label){
  const a=document.createElement("a");a.className="special-link";a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.textContent=label+" ↗";return a;
 }
 function bookingLine(s,now){
  const b=s.booking||{},state=bookingStatus(s,now);
  const p=line(state.label,"booking-state");p.dataset.state=state.kind;
  return p;
 }
 function bookingStart(s){
  const b=s.booking||{};return b.openDate?"予約開始："+jpDate(b.openDate)+(b.openTime?" "+b.openTime:"（時刻未確認）")+(b.period?" / "+b.period:""):"";
 }
 function eventDates(s,now){
  const future=(s.dates||[]).filter(d=>d>=tokyoDateKey(now));
  return future.length?future.map(jpDate).join("・")+(s.time?" "+s.time:""):(s.booking?.period||"営業日・開催日は公式確認");
 }
 function makeCard(s,now,bookingOnly=false){
  const article=document.createElement("article");article.className="card experience-card";
  article.append(categoryPill(s.category));
  const heading=document.createElement("h3");heading.textContent=s.name;article.append(heading);
  article.append(cardDetail("pin",s.area+" / "+(s.ageLabel||"対象年齢未確認")),bookingLine(s,now));
  if(bookingStart(s))article.append(line(bookingStart(s),"booking-start"));
  article.append(line((s.dates?"開催：":"日程：")+eventDates(s,now)));
  if(s.booking?.method)article.append(line(s.booking.method));
  if(!bookingOnly){
   article.append(cardDetail("adult","大人 "+(s.adultLabel||"未確認")),cardDetail("child","子ども "+(s.childLabel||"未確認")),
    cardDetail("free","無料条件："+(s.freeAge||"未確認")),
    cardDetail(s.indoor===false?"outdoor":"indoor",s.indoor===true?"屋内":s.indoor===false?"屋外":"屋内外：未確認"),
    cardDetail("stroller","ベビーカー："+(s.strollerNote||(s.stroller===true?"可":s.stroller===false?"不可":"未確認"))),
    cardDetail("family","オムツ交換台："+(s.diaper===true?"あり":s.diaper===false?"なし":"未確認")));
   if(s.note)article.append(line(s.note));
  }
  article.append(line("公式情報確認："+jpDate(s.checked),"experience-checked"),sourceLink(s.source,"公式情報・予約を確認"));
  if(s.extraUrl)article.append(sourceLink(s.extraUrl,"関連公式案内"));
  if(!bookingOnly&&s.accessUrl)article.append(sourceLink(s.accessUrl,"施設・子連れ設備案内"));
  return article;
 }
 function render(){
  const now=new Date(),age=$("age").value===""?null:Number($("age").value);
  const filtered=searchSpots(spots,{query:$("query").value,category,age,date:selectedDate,indoor:$("indoor").checked,stroller:$("stroller").checked,diaper:$("diaper").checked,ready:$("ready").checked,now});
  updateDateSelection();updateConditionSummary();
  categoryButtons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.category===category)));
  $("status").textContent=filtered.length+"件"+(filtered.length?"":"：条件を変えるか、公式情報を確認してね。");
  $("cards").replaceChildren(...filtered.map(s=>makeCard(s,now)));
  const announcements=bookingAnnouncements(spots,now);
  $("booking-cards").replaceChildren(...announcements.map(s=>makeCard(s,now,true)));
  if(!announcements.length)$("booking-cards").append(line("現在、確認期限内の予約開始情報はありません。"));
 }
 // The feed is only offered if deployed (older PR preview workflows omit it).
 fetch("feed.xml",{method:"HEAD"}).then(r=>{if(r.ok&&/xml/i.test(r.headers.get("content-type")||""))$("rss-link").hidden=false;}).catch(()=>{});
 // Static special programmes have a separately verified date; don't keep showing stale entries.
 const specialAge=daysSince("2026-12-16",tokyoDateKey());
 if(specialAge<0||specialAge>30){
  document.querySelectorAll(".special-card").forEach(el=>el.hidden=true);
  document.querySelectorAll(".special-list").forEach(el=>el.prepend(line("確認期限を過ぎたため掲載を保留しています。")));
 }
 const jump=()=>{render();$("results").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});};
 $("search").addEventListener("submit",e=>{e.preventDefault();haptic("confirm");jump();});
 document.querySelectorAll("[data-query]").forEach(b=>b.addEventListener("click",()=>{haptic("select");$("query").value=b.dataset.query;jump();}));
 // Replay a short, stronger icon gesture on every activation, including deselection.
 const tapMotionTimers=new WeakMap();
 function reactToCategoryTap(button){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  clearTimeout(tapMotionTimers.get(button));
  button.classList.remove("category-reacting");
  void button.offsetWidth;
  button.classList.add("category-reacting");
  tapMotionTimers.set(button,setTimeout(()=>{
   button.classList.remove("category-reacting");tapMotionTimers.delete(button);
  },720));
 }
 // Physical press begins on contact, then releases once after a short minimum hold.
 const pressStates=new WeakMap();
 const heldPointers=new Map();
 function beginCategoryPress(button){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const previous=pressStates.get(button);
  if(previous)clearTimeout(previous.timer);
  pressStates.set(button,{started:performance.now(),timer:null});
  button.classList.add("category-pressing");
 }
 function releaseCategoryPress(button,cancelled=false){
  const state=pressStates.get(button);
  if(!state)return;
  clearTimeout(state.timer);
  const finish=()=>{if(pressStates.get(button)!==state)return;button.classList.remove("category-pressing");pressStates.delete(button);};
  const remaining=cancelled?0:Math.max(0,85-(performance.now()-state.started));
  if(remaining===0)finish();else state.timer=setTimeout(finish,remaining);
 }
 categoryButtons.forEach(b=>{
  b.addEventListener("pointerdown",e=>{
   if(!e.isPrimary||e.button!==0)return;
   heldPointers.set(e.pointerId,b);beginCategoryPress(b);
  });
  b.addEventListener("click",e=>{
   if(e.detail===0){beginCategoryPress(b);releaseCategoryPress(b);}
   const deselect=category===b.dataset.category;
   haptic(deselect?"deselect":"select");category=deselect?"":b.dataset.category;render();reactToCategoryTap(b);
  });
 });
 function endCategoryPointer(e){
  const button=heldPointers.get(e.pointerId);
  if(!button)return;
  heldPointers.delete(e.pointerId);releaseCategoryPress(button,e.type==="pointercancel");
 }
 document.addEventListener("pointerup",endCategoryPointer,true);
 document.addEventListener("pointercancel",endCategoryPointer,true);
 window.addEventListener("blur",()=>{heldPointers.clear();categoryButtons.forEach(b=>releaseCategoryPress(b,true));});
 ["age","indoor","stroller","diaper","ready"].forEach(id=>$(id).addEventListener("change",render));
 $("reset").addEventListener("click",()=>{haptic("deselect");category="";selectedDate="";dateStrip.scrollLeft=0;$("query").value="";$("age").value="";$("indoor").checked=false;$("stroller").checked=false;$("diaper").checked=false;$("ready").checked=false;render();});
 render();
}
