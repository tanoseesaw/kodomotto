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
// Open-Meteo WMO daily weather codes. Unknown or missing data is not guessed.
function weatherKind(code){
 if(code===0)return ["sun","晴れ"];
 if(code===1||code===2)return ["partly","晴れ時々くもり"];
 if(code===3)return ["cloud","くもり"];
 if([45,48].includes(code))return ["fog","霧"];
 if([51,53,55,56,57,61,63,65,66,67,80,81,82].includes(code))return ["rain","雨"];
 if([71,73,75,77,85,86].includes(code))return ["snow","雪"];
 if([95,96,99].includes(code))return ["storm","雷雨"];
 return null;
}
function parseDailyWeather(daily){
 if(!daily||!Array.isArray(daily.time)||!Array.isArray(daily.weather_code)||!Array.isArray(daily.temperature_2m_max))return [];
 return daily.time.flatMap((date,i)=>{
  const kind=weatherKind(daily.weather_code[i]),temp=daily.temperature_2m_max[i];
  if(typeof date!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!kind||!Number.isFinite(temp))return [];
  return [{date,kind:kind[0],label:kind[1],high:Math.round(temp)}];
 });
}
// Only publish an image when the editor has recorded permission and attribution.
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
function searchSpots(items, {query="", category="", age=null, indoor=false, stroller=false,date=""}={}) {
 const tokens=query.normalize("NFKC").toLowerCase().trim().split(/\s+/u).filter(Boolean);
 return items.filter(s=>matchesDate(s,date)&&(!category||s.category===category)&&(age===null||age>=s.min)&&(!indoor||s.indoor)&&(!stroller||s.stroller)&&tokens.every(t=>t==="無料"?s.adult===0&&s.child===0:t==="雨の日"?s.indoor:[s.name,s.area,s.tags,s.category].join(" ").normalize("NFKC").toLowerCase().includes(t)));
}
function childPrice(s, age){return age!==null && age<s.freeUnder?0:s.child;}
// Short, optional haptics. Unsupported or blocked devices fail silently.
function playHaptic(kind="select", device=typeof navigator==="undefined"?null:navigator, enabled=true){
 if(!enabled || !device || typeof device.vibrate!=="function")return false;
 const durations={select:10,deselect:6,confirm:16};
 if(!Object.prototype.hasOwnProperty.call(durations,kind))return false;
 try{return device.vibrate(durations[kind])===true;}catch{return false;}
}
if(typeof module!=="undefined") module.exports={searchSpots,childPrice,spots,playHaptic,tokyoDateKey,dateChoices,matchesDate,weatherKind,parseDailyWeather,approvedImage};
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
 function updateConditionSummary(){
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
 // A single small request for central Tokyo; never request device location.
 const weatherCacheKey="kodomotto:tokyo-weather:v1";
 const weatherIcons={
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2 2m11.6 11.6 2 2m0-15.6-2 2M6.2 17.8l-2 2"/>',
  partly:'<circle cx="8" cy="7" r="3.5"/><path d="M8 0v2M1 7h2m12 0h2M2.5 1.5l1.5 1.5m8 0 1.5-1.5"/><path fill="white" d="M7 20a4 4 0 0 1-1-7.9 5.5 5.5 0 0 1 10.6-1.3A4.6 4.6 0 1 1 19 20Z"/>',
  cloud:'<path d="M5.5 18a4.5 4.5 0 0 1-1-8.9 6 6 0 0 1 11.5-1.5A5.2 5.2 0 1 1 18 18Z"/>',
  fog:'<path d="M4 6h16M2 10h20M5 14h14M2 18h20"/>',
  rain:'<path d="M5.5 13a3.8 3.8 0 0 1-.8-7.5 5.3 5.3 0 0 1 10-1.1A4.5 4.5 0 1 1 18 13Z"/><path d="m7 16-1.5 4m7-4-1.5 4m7-4-1.5 4"/>',
  snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M3.5 10.5l4-1-1-4m14 8-4 1 1 4M3.5 13.5l4 1-1 4m14-8-4-1 1-4"/>',
  storm:'<path d="M5.5 12a3.8 3.8 0 0 1-.8-7.5 5.3 5.3 0 0 1 10-1.1A4.5 4.5 0 1 1 18 12H15"/><path d="m12 11-5 7h5l-1 5 6-8h-5Z"/>'
 };
 function showWeather(daily){
  const records=new Map(parseDailyWeather(daily).map(w=>[w.date,w]));
  let shown=0;
  for(const button of dateButtons){
   const weather=records.get(button.dataset.date);
   if(!weather)continue;
   const info=document.createElement("span");info.className="date-weather";
   info.setAttribute("aria-hidden","true");
   const glyph=document.createElement("span");glyph.className="weather-glyph";
   glyph.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false">'+weatherIcons[weather.kind]+'</svg>';
   const high=document.createElement("span");high.className="weather-high";high.textContent=weather.high+"°";
   info.append(glyph,high);button.append(info);
   const label=button.getAttribute("aria-label")+" "+weather.label+" 予想最高気温"+weather.high+"度";
   button.setAttribute("aria-label",label);button.title=weather.label+"・予想最高気温 "+weather.high+"℃";
   shown++;
  }
  if(shown){dateStrip.classList.add("has-weather");$("weather-source").hidden=false;}
 }
 async function loadTokyoWeather(){
  const now=Date.now(),today=days[0].key;
  try{
   const cached=JSON.parse(localStorage.getItem(weatherCacheKey)||"null");
   if(cached&&cached.today===today&&now-cached.savedAt>=0&&now-cached.savedAt<3600000&&parseDailyWeather(cached.daily).some(w=>w.date===today)){showWeather(cached.daily);return;}
  }catch{}
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),6000);
  try{
   const url="https://api.open-meteo.com/v1/forecast?latitude=35.6812&longitude=139.7671&daily=weather_code%2Ctemperature_2m_max&timezone=Asia%2FTokyo&forecast_days=7";
   const response=await fetch(url,{signal:controller.signal,referrerPolicy:"no-referrer",credentials:"omit"});
   if(!response.ok)return;
   const data=await response.json();
   if(!parseDailyWeather(data.daily).length)return;
   showWeather(data.daily);
   try{localStorage.setItem(weatherCacheKey,JSON.stringify({today,savedAt:Date.now(),daily:data.daily}));}catch{}
  }catch{}finally{clearTimeout(timeout);}
 }
 void loadTokyoWeather();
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
   detailSection("こども連れの設備",[
    ["屋内・屋外",s.indoor?"屋内":"屋外"],["ベビーカー",s.stroller?"利用可（例）":"利用不可（例）"],["おむつ交換台","未確認"],["男性の利用可否","未確認"],["授乳室","未確認"],["おむつ処分","未確認"],["飲食スペース","未確認"],["泣いても大丈夫か","未確認"],["バリアフリー","未確認"]
   ]),
   detailSection("アクセス",[
    ["エリア",s.area],["住所・最寄り駅","未確認"]
   ]),
   detailText("p","公式サイト・予約先：架空のサンプルのため未登録","detail-disclaimer")
  );
  detailContent.scrollTop=0;detailDialog.showModal();document.body.classList.add("detail-open");$("detail-close").focus({preventScroll:true});
 }
 $("detail-close").addEventListener("click",()=>detailDialog.close());
 detailDialog.addEventListener("click",e=>{if(e.target!==detailDialog)return;const b=detailDialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)detailDialog.close();});
 detailDialog.addEventListener("close",()=>{document.body.classList.remove("detail-open");detailContent.replaceChildren();if(detailTrigger?.isConnected)detailTrigger.focus({preventScroll:true});detailTrigger=null;});
 function render(){
 const age=$("age").value===""?null:Number($("age").value);
 const filtered=searchSpots(spots,{query:$("query").value,category,age,date:selectedDate,indoor:$("indoor").checked,stroller:$("stroller").checked});
 updateDateSelection();
 updateConditionSummary();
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
 ["age","indoor","stroller"].forEach(id=>$(id).addEventListener("change",render));
 $("reset").addEventListener("click",()=>{haptic("deselect");category="";selectedDate="";dateStrip.scrollLeft=0;$("query").value="";$("age").value="";$("indoor").checked=false;$("stroller").checked=false;render();});
 render();
}