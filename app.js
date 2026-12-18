"use strict";
const spots = [
  {
    "name": "恐竜と化石の展示（例）",
    "category": "みる・きく",
    "area": "上野",
    "tags": "恐竜 科学 雨の日",
    "min": 0,
    "indoor": true,
    "stroller": true,
    "adult": 600,
    "child": 300,
    "freeUnder": 6
  },
  {
    "name": "親子でつくる紙のアトリエ（例）",
    "category": "つくる",
    "area": "蔵前",
    "tags": "工作 雨の日 アート",
    "min": 3,
    "indoor": true,
    "stroller": true,
    "adult": 1000,
    "child": 800,
    "freeUnder": 0
  },
  {
    "name": "広場でまるを探そう（例）",
    "category": "あそぶ",
    "area": "上野",
    "tags": "無料 公園",
    "min": 0,
    "indoor": false,
    "stroller": true,
    "adult": 0,
    "child": 0,
    "freeUnder": 0
  },
  {
    "name": "親子で楽しむランチ体験（例）",
    "category": "あじわう",
    "area": "浅草",
    "tags": "食事 雨の日",
    "min": 4,
    "indoor": true,
    "stroller": false,
    "adult": 2500,
    "child": 1200,
    "freeUnder": 0
  },
  {
    "name": "0歳からのコンサート（例）",
    "category": "みる・きく",
    "area": "東京",
    "tags": "音楽 コンサート 0歳 赤ちゃん 親子 クラシック 雨の日",
    "min": 0,
    "indoor": true,
    "stroller": false,
    "adult": 1500,
    "child": 500,
    "freeUnder": 0
  },
  {
    "name": "親子のパンづくり（例）",
    "category": "つくる",
    "area": "清澄白河",
    "tags": "食 工作 雨の日",
    "min": 5,
    "indoor": true,
    "stroller": false,
    "adult": 2000,
    "child": 1000,
    "freeUnder": 0
  }
];
// Sample operating days only; these are not real schedules or availability.
const sampleWeekdays=[[0,1,2,3,4,5,6],[0,3,6],[0,1,2,3,4,5,6],[0,1,2,3,4,5,6],[0,6],[0,6]];
spots.forEach((s,i)=>{s.weekdays=sampleWeekdays[i];});
const guideMoods=[
 {key:"park",label:"公園でのんびり",setting:"outdoor"},
 {key:"indoor_play",label:"室内遊び場でガッツリ",setting:"indoor"},
 {key:"planetarium",label:"プラネタリウム",setting:"indoor"},
 {key:"amusement",label:"遊園地",setting:"outdoor"},
 {key:"aquarium",label:"水族館",setting:"indoor"}
];
function guideChoices(setting){return guideMoods.filter(m=>!setting||m.setting===setting);}
function matchesGuide(s,setting,mood){return (!setting||(setting==="indoor"?s.indoor===true:s.indoor===false))&&(!mood||s.mood===mood);}
spots[2].mood="park";
// Additional fictional examples. Dates deliberately unknown.
spots.push(
 {name:"室内で思いきりあそぼう（例）",category:"あそぶ",area:"東京",tags:"室内遊び場",min:0,indoor:true,stroller:true,adult:800,child:1000,freeUnder:0,mood:"indoor_play"},
 {name:"星空を楽しむプラネタリウム（例）",category:"みる・きく",area:"東京",tags:"プラネタリウム 星空",min:0,indoor:true,stroller:false,adult:800,child:400,freeUnder:0,mood:"planetarium"},
 {name:"親子で楽しむ遊園地（例）",category:"あそぶ",area:"東京",tags:"遊園地 乗り物",min:0,indoor:false,stroller:true,adult:1000,child:600,freeUnder:0,mood:"amusement"},
 {name:"水族館で海の生き物をみよう（例）",category:"みる・きく",area:"東京",tags:"水族館 魚",min:0,indoor:true,stroller:true,adult:1200,child:600,freeUnder:0,mood:"aquarium"}
);

// Initial verified facility names and official links; map positions are approximate.
// No assumed prices, age limits, equipment or opening dates.
const realFacilities=[
  {
    "id": "galaxcity",
    "name": "ギャラクシティ まるちたいけんドーム",
    "area": "足立区・西新井",
    "mood": "planetarium",
    "lat": 35.78,
    "lon": 139.79,
    "official_url": "https://www.galaxcity.jp/facilities/multi-experience-dome.html",
    "source_url": "https://www.galaxcity.jp/facilities/multi-experience-dome.html",
    "verified_at": "2026-12-16",
    "category": "みる・きく",
    "indoor": true,
    "facility": true
  },
  {
    "id": "katsushika",
    "name": "葛飾区郷土と天文の博物館",
    "area": "葛飾区・白鳥",
    "mood": "planetarium",
    "lat": 35.75278,
    "lon": 139.84361,
    "official_url": "https://www.museum.city.katsushika.lg.jp/planetarium/",
    "source_url": "https://www.museum.city.katsushika.lg.jp/planetarium/",
    "verified_at": "2026-12-16",
    "category": "みる・きく",
    "indoor": true,
    "facility": true
  },
  {
    "id": "hanayashiki",
    "name": "浅草花やしき",
    "area": "台東区・浅草",
    "mood": "amusement",
    "lat": 35.715,
    "lon": 139.795,
    "official_url": "https://www.hanayashiki.net/",
    "source_url": "https://www.hanayashiki.net/",
    "verified_at": "2026-12-16",
    "category": "あそぶ",
    "indoor": false,
    "facility": true
  },
  {
    "id": "arakawa",
    "name": "あらかわ遊園",
    "area": "荒川区・西尾久",
    "mood": "amusement",
    "lat": 35.753,
    "lon": 139.755,
    "official_url": "https://www.city.arakawa.tokyo.jp/yuuen/",
    "source_url": "https://www.city.arakawa.tokyo.jp/yuuen/",
    "verified_at": "2026-12-16",
    "category": "あそぶ",
    "indoor": false,
    "facility": true
  },
  {
    "id": "sumida",
    "name": "すみだ水族館",
    "area": "墨田区・押上",
    "mood": "aquarium",
    "lat": 35.71,
    "lon": 139.81,
    "official_url": "https://www.sumida-aquarium.com/about/access/",
    "source_url": "https://www.sumida-aquarium.com/about/access/",
    "verified_at": "2026-12-16",
    "category": "みる・きく",
    "indoor": true,
    "facility": true
  },
  {
    "id": "sunshine",
    "name": "サンシャイン水族館",
    "area": "豊島区・東池袋",
    "mood": "aquarium",
    "lat": 35.729,
    "lon": 139.719,
    "official_url": "https://sunshinecity.jp/aquarium/access/",
    "source_url": "https://sunshinecity.jp/aquarium/access/",
    "verified_at": "2026-12-16",
    "category": "みる・きく",
    "indoor": true,
    "facility": true
  },
  {
    "id": "ueno",
    "name": "上野恩賜公園",
    "area": "台東区・上野",
    "mood": "park",
    "lat": 35.715,
    "lon": 139.774,
    "official_url": "https://www.kensetsu.metro.tokyo.lg.jp/ja/jimusho/toubuk/ueno",
    "source_url": "https://www.kensetsu.metro.tokyo.lg.jp/ja/jimusho/toubuk/ueno",
    "verified_at": "2026-12-16",
    "category": "あそぶ",
    "indoor": false,
    "facility": true
  },
  {
    "id": "yoyogi",
    "name": "代々木公園",
    "area": "渋谷区・代々木",
    "mood": "park",
    "lat": 35.672,
    "lon": 139.695,
    "official_url": "https://www.tokyo-park.or.jp/park/yoyogi/index.html",
    "source_url": "https://www.tokyo-park.or.jp/park/yoyogi/index.html",
    "verified_at": "2026-12-16",
    "category": "あそぶ",
    "indoor": false,
    "facility": true
  },
  {
    "id": "asobono",
    "name": "ASOBono!（アソボ～ノ！）",
    "area": "文京区・後楽",
    "mood": "indoor_play",
    "lat": 35.705,
    "lon": 139.752,
    "official_url": "https://www.tokyo-dome.co.jp/asobono/",
    "source_url": "https://www.tokyo-dome.co.jp/asobono/",
    "verified_at": "2026-12-16",
    "category": "あそぶ",
    "indoor": true,
    "facility": true
  },
  {
    "id": "asobimare",
    "name": "東京あそびマーレ",
    "area": "八王子市・別所",
    "mood": "indoor_play",
    "lat": 35.625,
    "lon": 139.39,
    "official_url": "https://asobimare.jp/tokyo/",
    "source_url": "https://asobimare.jp/tokyo/",
    "verified_at": "2026-12-16",
    "category": "あそぶ",
    "indoor": true,
    "facility": true
  }
];
function distanceKm(a,b){
 if(!a||!b||![a.lat,a.lon,b.lat,b.lon].every(Number.isFinite))return Infinity;
 const rad=n=>n*Math.PI/180;
 const dlat=rad(b.lat-a.lat),dlon=rad(b.lon-a.lon);
 const h=Math.sin(dlat/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dlon/2)**2;
 return 6371*2*Math.asin(Math.sqrt(Math.min(1,Math.max(0,h))));
}
function nearbyFacilities(items,mood,position){
 const filtered=items.filter(s=>s.mood===mood);
 return position?filtered.slice().sort((a,b)=>distanceKm(position,a)-distanceKm(position,b)):filtered;
}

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
// Only publish an image when the editor has recorded permission and attribution.
// Official links are editorially verified URLs; never infer a URL from a title.
function officialLink(value){
 if(typeof value!=="string"||!value.trim())return null;
 try{const url=new URL(value);return url.protocol==="https:"&&!url.username&&!url.password?url.href:null;}catch{return null;}
}
function facilityStatus(value){
 if(value===true||value==="yes")return {state:"available",label:"〇"};
 if(value===false||value==="no")return {state:"unavailable",label:"─"};
 return {state:"unknown",label:"未確認"};
}
function approvedImage(image){
 if(!image||image.permission!=="approved")return null;
 if(![image.license,image.credit].every(v=>typeof v==="string"&&v.trim()))return null;
 try{
  const url=new URL(image.url),source=new URL(image.source_url);
  if(url.protocol!=="https:"||source.protocol!=="https:"||url.username||url.password||source.username||source.password)return null;
  return {url:url.href,source_url:source.href,credit:image.credit,license:image.license,alt:typeof image.alt==="string"?image.alt:""};
 }catch{return null;}
}
function matchesDate(spot,date){
 if(!date)return true;
 if(Array.isArray(spot.dates))return spot.dates.includes(date);
 if(!Array.isArray(spot.weekdays))return false;
 return spot.weekdays.includes(new Date(date+"T00:00:00Z").getUTCDay());
}
function searchSpots(items, {query="", category="", age=null, indoor=false, stroller=false,date="",setting="",mood=""}={}) {
 const tokens=query.normalize("NFKC").toLowerCase().trim().split(/\s+/u).filter(Boolean);
 return items.filter(s=>matchesGuide(s,setting,mood)&&matchesDate(s,date)&&(!category||s.category===category)&&(age===null||age>=s.min)&&(!indoor||s.indoor)&&(!stroller||s.stroller)&&tokens.every(t=>t==="無料"?s.adult===0&&s.child===0:t==="雨の日"?s.indoor:[s.name,s.area,s.tags,s.category].join(" ").normalize("NFKC").toLowerCase().includes(t)));
}
function childPrice(s, age){return age!==null && age<s.freeUnder?0:s.child;}
// Short, optional haptics. Unsupported or blocked devices fail silently.
function playHaptic(kind="select", device=typeof navigator==="undefined"?null:navigator, enabled=true){
 if(!enabled || !device || typeof device.vibrate!=="function")return false;
 const durations={select:10,deselect:6,confirm:16};
 if(!Object.prototype.hasOwnProperty.call(durations,kind))return false;
 try{return device.vibrate(durations[kind])===true;}catch{return false;}
}
if(typeof module!=="undefined") module.exports={searchSpots,childPrice,spots,playHaptic,tokyoDateKey,dateChoices,matchesDate,approvedImage,officialLink,facilityStatus,guideChoices,matchesGuide,distanceKm,nearbyFacilities,realFacilities};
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
 let category="",selectedDate="",guideSetting="",guideMood="",guideDraft="",guideStep=0;
 let nearbyPosition=null,nearbyState="idle",nearbyRequest=0;
 function updateConditionSummary(){
  const summary=$("active-search-conditions");summary.replaceChildren();
  const add=(label,clear)=>{
   const b=document.createElement("button");b.type="button";b.className="condition-chip";b.textContent=label+" ×";b.setAttribute("aria-label",label+"の条件を解除");
   b.addEventListener("click",()=>{haptic("deselect");clear();render();});summary.append(b);
  };
  if(category)add(category,()=>{category="";});
  if(selectedDate){const d=days.find(d=>d.key===selectedDate);if(d)add(d.month+"月"+d.day+"日",()=>{selectedDate="";});}
  if(guideSetting)add(guideSetting==="indoor"?"屋内":"屋外",()=>{guideSetting="";if(guideStep===2)renderGuide();});
  if(guideMood)add(guideMoods.find(m=>m.key===guideMood).label,()=>{guideMood="";if(guideStep===2)renderGuide();});
  summary.hidden=!category&&!selectedDate&&!guideSetting&&!guideMood;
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

 const yen=n=>n===0?"無料":n.toLocaleString("ja-JP")+"円";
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
 // Details are created only when a result is opened. No image request on the list.
 const detailDialog=$("experience-detail"),detailContent=$("detail-content");
 let detailTrigger=null;
 function detailText(tag,text,className){
  const node=document.createElement(tag);node.textContent=text;if(className)node.className=className;return node;
 }
 function detailSection(title,rows){
  const section=document.createElement("section");section.className="detail-section";
  section.append(detailText("h3",title));
  const dl=document.createElement("dl");
  for(const [label,value] of rows){
   const row=document.createElement("div");row.append(detailText("dt",label),detailText("dd",value));dl.append(row);
  }
  section.append(dl);return section;
 }
 function detailFacilities(s){
  const section=document.createElement("section");section.className="detail-section";
  section.append(detailText("h3","こども連れの設備"));
  const icons={
   stroller:infoIcons.stroller,
   diaper:'<circle cx="7" cy="9" r="2.5"/><path d="M10 8h9v5h-9zM2 15h20v2H2zM4 17h2v6H4zM18 17h2v6h-2z"/>',
   nursing:'<path fill-rule="evenodd" d="M10 2h4v4l3 3v11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9l3-3V2Zm-1 10v2h6v-2H9Z"/>',
   male:infoIcons.family,
   food:'<path d="M3 2h2v7h2V2h2v7h2V2h2v8q0 3-4 4v8H6v-8q-3-1-3-4ZM20 2q-5 3-5 10v2h3v8h3V2Z"/>',
   accessible:'<circle cx="11" cy="3.5" r="2.5"/><path d="M9 7h3l1 5h6l3 8-3 1-2.5-6H10Z"/><path d="M7 10a6 6 0 1 0 9 8" stroke="currentColor" stroke-width="2.7" fill="none" stroke-linecap="round"/>',
   disposal:'<path d="M4 5h16v2H4zM9 2h6v2H9zM6 8h12l-1 14H7Z"/>',
   cry:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8.5" cy="10" r="1.3"/><circle cx="15.5" cy="10" r="1.3"/><path d="M8 15q4 5 8 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
  };
  const grid=document.createElement("div");grid.className="facility-grid";
  for(const [icon,label,value] of [
   ["stroller","ベビーカー",s.stroller],["diaper","おむつ交換台",s.diaper_table],["nursing","授乳室",s.nursing_room],
   ["male","男性の育児設備利用",s.diaper_table_male_access],["food","飲食スペース",s.dining_space],["accessible","バリアフリー",s.accessible],
   ["disposal","おむつ処分",s.diaper_disposal],["cry","泣いても大丈夫",s.crying_allowed]
  ]){
   const status=facilityStatus(value),tile=document.createElement("div");tile.className="facility-tile";tile.dataset.state=status.state;
   const glyph=document.createElement("span");glyph.className="facility-icon";glyph.setAttribute("aria-hidden","true");glyph.innerHTML='<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" focusable="false">'+icons[icon]+'</svg>';
   const statusText=detailText("span",status.label,"facility-status");if(status.state==="unavailable")statusText.setAttribute("aria-label","非対応");if(status.state==="available")statusText.setAttribute("aria-label","利用可");tile.append(glyph,detailText("span",label,"facility-label"),statusText);grid.append(tile);
  }
  section.append(grid,detailText("p","屋内・屋外："+(s.indoor===true?"屋内":s.indoor===false?"屋外":"未確認"),"detail-disclaimer"));
  return section;
 }
 function experienceLinks(s){
  const section=document.createElement("section");section.className="detail-section detail-links";
  section.append(detailText("h3","公式情報・予約"));
  const official=officialLink(s.official_url),booking=officialLink(s.booking_url),source=officialLink(s.source_url);
  function add(url,label,primary){
   const a=document.createElement("a");a.className=primary?"detail-external primary":"detail-external";a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.append(detailText("span",label),detailText("span","↗"));a.lastChild.setAttribute("aria-hidden","true");section.append(a);
  }
  if(official)add(official,"公式Webサイトを見る",true);
  if(booking&&booking!==official)add(booking,"公式予約ページを見る",!official);
  if(source&&source!==official&&source!==booking)add(source,"情報の出典を見る",!official&&!booking);
  if(!official&&!booking&&!source)section.append(detailText("p","公式Webサイト・予約先：未登録（架空のサンプル）","detail-disclaimer"));
  if(typeof s.verified_at==="string"&&s.verified_at) section.append(detailText("p","最終確認："+s.verified_at,"detail-disclaimer"));
  return section;
 }
 function openExperience(s,age,trigger){
  detailTrigger=trigger;detailContent.replaceChildren();
  const hero=document.createElement("div");hero.className="detail-visual";hero.dataset.category=s.category;
  const fallback=document.createElement("div");fallback.className="detail-illustration";
  const source=categoryIcons.get(s.category);
  if(source){const svg=source.cloneNode(true);svg.querySelectorAll("[class]").forEach(e=>e.removeAttribute("class"));svg.setAttribute("aria-hidden","true");svg.setAttribute("focusable","false");fallback.append(svg);}
  fallback.append(detailText("span","カテゴリーイラスト"));hero.append(fallback);
  const approved=approvedImage(s.image);
  if(approved){
   const img=document.createElement("img");img.alt=approved.alt||s.name;img.decoding="async";img.referrerPolicy="no-referrer";img.hidden=true;
   const credit=detailText("p","画像："+approved.credit+" / "+approved.license,"detail-credit");credit.hidden=true;
   const sourceLink=document.createElement("a");sourceLink.href=approved.source_url;sourceLink.target="_blank";sourceLink.rel="noopener noreferrer";sourceLink.textContent=" 出典";credit.append(sourceLink);
   img.addEventListener("load",()=>{img.hidden=false;fallback.hidden=true;credit.hidden=false;},{once:true});
   img.addEventListener("error",()=>{img.remove();credit.remove();fallback.hidden=false;},{once:true});
   hero.append(img,credit);img.src=approved.url;
  }
  const title=detailText("h2",s.name);title.id="detail-title";
  detailContent.append(hero,categoryPill(s.category),title,cardDetail("pin",s.area+" / "+s.min+"歳〜"),detailText("p","試作データ：実在する施設・開催情報ではありません。","detail-disclaimer"));
  const weekday=Array.isArray(s.weekdays)?s.weekdays.map(n=>dayNames[n]).join("・")+"曜日（架空の設定）":"未確認";
  detailContent.append(
   detailSection("開催・予約",[
    ["開催日・曜日",weekday],["営業時間・最終入場","未確認"],["予約の要否","未確認"],["予約開始日時","未確認"],["参加方法","未確認"]
   ]),
   detailSection("料金",[
    ["大人",yen(s.adult)],["子ども",yen(s.child)],["年齢別無料条件",s.freeUnder?s.freeUnder+"歳未満無料（例）":"年齢別無料設定なし"],...(age!==null?[["選択した"+age+"歳の料金",yen(childPrice(s,age))]]:[]),["障害者割引","未確認"],["介助者割引","未確認"]
   ]),
   detailFacilities(s),
   detailSection("アクセス",[
    ["エリア",s.area],["住所・最寄り駅","未確認"]
   ]),
   experienceLinks(s)
  );
  detailContent.scrollTop=0;detailDialog.showModal();document.body.classList.add("detail-open");$("detail-close").focus({preventScroll:true});
 }
 $("detail-close").addEventListener("click",()=>detailDialog.close());
 detailDialog.addEventListener("click",e=>{if(e.target!==detailDialog)return;const b=detailDialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)detailDialog.close();});
 detailDialog.addEventListener("close",()=>{document.body.classList.remove("detail-open");detailContent.replaceChildren();if(detailTrigger?.isConnected)detailTrigger.focus({preventScroll:true});detailTrigger=null;});
 function requestNearby(){
  const token=++nearbyRequest;
  if(!navigator.geolocation){nearbyState="unavailable";render();return;}
  nearbyState="loading";render();
  navigator.geolocation.getCurrentPosition(p=>{
   if(token!==nearbyRequest)return;
   nearbyPosition={lat:p.coords.latitude,lon:p.coords.longitude};nearbyState="ready";render();
  },()=>{if(token!==nearbyRequest)return;nearbyState="unavailable";render();},{enableHighAccuracy:false,timeout:8000,maximumAge:60000});
 }
 function showFacility(s,trigger){
  detailTrigger=trigger;detailContent.replaceChildren();
  const hero=document.createElement("div");hero.className="detail-visual";hero.dataset.category=s.category;
  const art=document.createElement("div");art.className="detail-illustration";
  const source=categoryIcons.get(s.category);if(source){const svg=source.cloneNode(true);svg.querySelectorAll("[class]").forEach(e=>e.removeAttribute("class"));svg.setAttribute("aria-hidden","true");art.append(svg);}hero.append(art);
  const title=detailText("h2",s.name);title.id="detail-title";
  detailContent.append(hero,categoryPill(s.category),title,cardDetail("pin",s.area),detailText("p","実在施設の案内です。営業日・対象年齢・料金・予約は公式サイトで確認してください。","detail-disclaimer"),detailSection("開催・料金",[["営業日・空き状況","未確認"],["対象年齢","未確認"],["大人・子ども料金","公式サイトで確認"]]),detailFacilities(s),experienceLinks(s));
  detailContent.scrollTop=0;detailDialog.showModal();document.body.classList.add("detail-open");$("detail-close").focus({preventScroll:true});
 }
 function renderNearby(){
  const list=$("nearby-list"),panel=$("nearby-results");list.replaceChildren();panel.hidden=!guideMood;if(!guideMood)return;
  const mood=guideMoods.find(m=>m.key===guideMood);
  $("nearby-title").textContent=mood.label;
  const status=$("nearby-status");
  status.textContent=nearbyState==="loading"?"現在地を確認中…":nearbyState==="ready"?"登録施設を現在地から近い順に表示（直線距離の目安）":nearbyState==="unavailable"?"現在地を取得できないため登録順に表示":"現在地を使うと近い順に表示できます";
  $("nearby-locate").hidden=nearbyState==="loading"||nearbyState==="ready";
  const items=nearbyFacilities(realFacilities,guideMood,nearbyPosition);
  for(const s of items){
   const row=document.createElement("button");row.type="button";row.className="nearby-card";
   const title=detailText("strong",s.name),area=detailText("span",s.area,"nearby-area");
   const info=document.createElement("span");info.className="nearby-info";info.append(title,area);row.append(info);
   if(nearbyPosition){const km=distanceKm(nearbyPosition,s);row.append(detailText("span","約"+(km<1?Math.round(km*1000/100)*100+" m":km.toFixed(1)+" km"),"nearby-distance"));}
   row.append(detailText("span","›","nearby-chevron"));row.addEventListener("click",()=>showFacility(s,row));list.append(row);
  }
 }
 $("nearby-locate").addEventListener("click",requestNearby);
 function render(){
 const age=$("age").value===""?null:Number($("age").value);
 const filtered=searchSpots(spots,{query:$("query").value,category,age,date:selectedDate,indoor:$("indoor").checked,stroller:$("stroller").checked,setting:guideSetting,mood:guideMood});
 updateDateSelection();
 updateConditionSummary();
 renderNearby();
 categoryButtons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.category===category)));
 $("status").textContent=filtered.length+"件のサンプル"+(filtered.length?"":"：条件を変えてみてね。");
 $("cards").replaceChildren();
 filtered.forEach(s=>{
 const article=document.createElement("article");article.className="card";
 article.append(categoryPill(s.category));
 const heading=document.createElement("h3");heading.textContent=s.name;article.append(heading);
 article.append(
  cardDetail("pin",s.area+" / "+s.min+"歳〜"),
  cardDetail("adult","大人 "+yen(s.adult)),
  cardDetail("child","子ども "+yen(childPrice(s,age))),
  cardDetail("free",s.freeUnder?s.freeUnder+"歳未満無料（例）":"年齢別無料設定なし"),

  cardDetail(s.indoor?"indoor":"outdoor",s.indoor?"屋内":"屋外"),
  cardDetail(s.stroller?"stroller":"noStroller",s.stroller?"ベビーカー可":"ベビーカー不可")
 );
 const open=document.createElement("button");open.type="button";open.className="card-open";open.setAttribute("aria-label",s.name+"の詳細を見る");open.addEventListener("click",()=>openExperience(s,age,open));article.append(open);
 $("cards").append(article);
 });}
 const jump=()=>{render();$("results").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});};

 const guideArt={
  outdoor:'<circle cx="62" cy="18" r="12" fill="#ffd000"/><path d="M5 66 29 25 53 66Z" fill="#58cc02"/><path d="M36 66 56 39 77 66Z" fill="#3a9600"/>',
  indoor:'<path d="M7 32 42 6 77 32Z" fill="#2855e8"/><rect x="14" y="35" width="56" height="32" rx="4" fill="#91aaff"/><rect x="35" y="45" width="14" height="22" rx="2" fill="#2855e8"/>',
  park:'<rect x="19" y="38" width="7" height="25" rx="2" fill="#171717"/><circle cx="22" cy="27" r="20" fill="#58cc02"/><rect x="44" y="40" width="33" height="8" rx="3" fill="#ffd000"/><path d="M49 48v13m23-13v13" stroke="#171717" stroke-width="4" stroke-linecap="round"/>',
  indoor_play:'<rect x="8" y="35" width="30" height="30" rx="5" fill="#2855e8"/><circle cx="61" cy="50" r="15" fill="#ff4f85"/><path d="M19 30 42 5 65 30Z" fill="#ffd000"/>',
  planetarium:'<circle cx="42" cy="36" r="30" fill="#2855e8"/><path d="M39 13 43 24 55 25 46 32 49 44 39 37 29 44 32 32 23 25 35 24Z" fill="#ffd000"/><circle cx="59" cy="47" r="4" fill="white"/><circle cx="20" cy="45" r="2.5" fill="white"/>',
  amusement:'<circle cx="42" cy="32" r="24" fill="none" stroke="#ff4f85" stroke-width="5"/><path d="M42 8v48M18 32h48M25 15l34 34M25 49l34-34M42 32 28 68h28Z" fill="none" stroke="#171717" stroke-width="3" stroke-linejoin="round"/><circle cx="42" cy="32" r="7" fill="#ffd000"/>',
  aquarium:'<path d="M8 35C25 8 51 13 64 34L80 20V51L64 37C48 59 25 60 8 35Z" fill="#2855e8"/><circle cx="26" cy="33" r="4" fill="#171717"/><circle cx="71" cy="10" r="4" fill="#91aaff"/>'
 };
 // Collect the chosen pictures in two reserved slots beside the mascot.
 let guideLandingTimer=null;
 function syncGuideTokens(drop="",from=null){
  const place=guideStep===0?"":guideStep===1?guideDraft:guideSetting;
  const mood=guideStep===2?guideMood:"";
  for(const [id,key] of [["guide-token-place",place],["guide-token-mood",mood]]){
   const slot=$(id);if(!slot||slot.dataset.art===key)continue;
   slot.dataset.art=key;slot.replaceChildren();
   if(!key||!guideArt[key])continue;
   const picture=document.createElement("span");picture.className="guide-token-art";
   picture.innerHTML='<svg viewBox="0 0 84 72" width="84" height="72" focusable="false">'+guideArt[key]+'</svg>';
   slot.append(picture);
   if(drop===key&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
    const target=picture.getBoundingClientRect();
    const dx=from?from.left+from.width/2-target.left-target.width/2:0;
    const dy=from?from.top+from.height/2-target.top-target.height/2:-72;
    const scale=from&&target.width?from.width/target.width:1;
    picture.style.setProperty("--drop-x",dx+"px");
    picture.style.setProperty("--drop-y",dy+"px");
    picture.style.setProperty("--drop-scale",String(Math.max(.5,Math.min(1.8,scale))));
    picture.classList.add("is-landing");
   }
  }
 }
 function cancelGuideLanding(){if(guideLandingTimer!==null){clearTimeout(guideLandingTimer);guideLandingTimer=null;}}
 function renderGuide(focus=false,drop="",from=null){
  const q=$("guide-question"),opts=$("guide-options");opts.replaceChildren();
  $("guide-step").replaceChildren();$("guide-step").hidden=guideStep===2;
  if(guideStep<2){$("guide-step").setAttribute("aria-label",(guideStep+1)+"問目、全2問");for(let i=0;i<2;i++){const dot=document.createElement("span");dot.className="guide-progress-dot";dot.classList.toggle("is-current",i===guideStep);dot.classList.toggle("is-done",i<guideStep);dot.setAttribute("aria-hidden","true");$("guide-step").append(dot);}}
  $("guide-reset").hidden=guideStep===0;$("guide-back").hidden=guideStep!==1;$("guide-skip").hidden=guideStep===2;
  q.textContent=guideStep===0?"どこ行く？":guideStep===1?"どんな気分？":"こんな体験はどう？";
  opts.classList.toggle("guide-first",guideStep===0);opts.classList.toggle("guide-moods",guideStep===1);opts.classList.toggle("guide-complete",guideStep===2);
  function add(label,action,art){const b=document.createElement("button");b.type="button";b.className="guide-choice";if(art&&guideArt[art]){const picture=document.createElement("span");picture.className="guide-art";picture.setAttribute("aria-hidden","true");picture.innerHTML='<svg viewBox="0 0 84 72" width="84" height="72" focusable="false">'+guideArt[art]+'</svg>';b.append(picture);}const text=document.createElement("span");text.className="guide-label";text.textContent=label;b.append(text);b.addEventListener("click",()=>{haptic("select");action(b.querySelector(".guide-art")?.getBoundingClientRect()||null);});opts.append(b);}
  if(guideStep===0){for(const [key,label] of [["outdoor","屋外"],["indoor","屋内"]])add(label,from=>{guideDraft=key;guideStep=1;renderGuide(true,key,from);},key);}
  else if(guideStep===1){for(const m of guideChoices(guideDraft))add(m.label,from=>finishGuide(m.key,from),m.key);}
  else{const recap=document.createElement("p");recap.className="guide-recap";recap.textContent=[guideSetting==="indoor"?"屋内":guideSetting==="outdoor"?"屋外":"",guideMoods.find(m=>m.key===guideMood)?.label||""].filter(Boolean).join("・")||"条件なし";opts.append(recap);add("体験をみる",()=>{cancelGuideLanding();jump();if(guideMood&&!nearbyPosition&&nearbyState==="idle")requestNearby();});}
  syncGuideTokens(drop,from);
  if(focus)q.focus({preventScroll:true});
 }
 function finishGuide(mood,from=null){
  cancelGuideLanding();guideSetting=guideDraft;guideMood=mood;guideStep=2;category="";$("query").value="";$("indoor").checked=false;renderGuide(false,mood,from);render();
  const complete=()=>{guideLandingTimer=null;if(guideStep!==2)return;jump();if(guideMood&&!nearbyPosition&&nearbyState==="idle")requestNearby();};
  if(mood&&!matchMedia("(prefers-reduced-motion: reduce)").matches)guideLandingTimer=setTimeout(complete,580);else complete();
 }
 function resetGuide(){cancelGuideLanding();nearbyRequest++;nearbyPosition=null;nearbyState="idle";guideSetting="";guideMood="";guideDraft="";guideStep=0;renderGuide();}
 $("guide-reset").addEventListener("click",()=>{resetGuide();render();$("guide-question").focus({preventScroll:true});});
 $("guide-back").addEventListener("click",()=>{guideStep=0;renderGuide(true);});
 $("guide-skip").addEventListener("click",()=>{haptic("select");if(guideStep===0){guideDraft="";guideStep=1;renderGuide(true);}else if(guideStep===1)finishGuide("");});
 renderGuide();
 $("search").addEventListener("submit",e=>{e.preventDefault();resetGuide();haptic("confirm");jump();});
 document.querySelectorAll("[data-query]").forEach(b=>b.addEventListener("click",()=>{resetGuide();haptic("select");$("query").value=b.dataset.query;jump();}));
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
 ["age","stroller"].forEach(id=>$(id).addEventListener("change",render));
 $("indoor").addEventListener("change",()=>{if($("indoor").checked&&guideSetting==="outdoor"){guideSetting="";guideMood="";if(guideStep===2)renderGuide();}render();});
 $("reset").addEventListener("click",()=>{haptic("deselect");category="";selectedDate="";resetGuide();dateStrip.scrollLeft=0;$("query").value="";$("age").value="";$("indoor").checked=false;$("stroller").checked=false;render();});
 render();
}