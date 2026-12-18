const {test}=require('node:test');const assert=require('node:assert/strict');const {searchSpots,childPrice,spots,playHaptic,tokyoDateKey,dateChoices,matchesDate}=require('../app.js');
test('無料は家族双方が無料',()=>assert.equal(searchSpots(spots,{query:'無料'}).length,1));
test('雨の日は屋内',()=>assert.ok(searchSpots(spots,{query:'雨の日'}).every(s=>s.indoor)));
test('複合条件',()=>assert.equal(searchSpots(spots,{query:'上野 恐竜',category:'みる・きく',age:3,stroller:true}).length,1));
test('年齢制限',()=>assert.equal(searchSpots(spots,{category:'つくる',age:2}).length,0));
test('6歳未満無料、6歳は有料',()=>{assert.equal(childPrice(spots[0],5),0);assert.equal(childPrice(spots[0],6),300);});
test('該当なし',()=>assert.equal(searchSpots(spots,{query:'zzzz'}).length,0));
test('haptics uses short distinct pulses',()=>{const calls=[];const device={vibrate(ms){calls.push(ms);return true;}};assert.equal(playHaptic('select',device),true);assert.equal(playHaptic('deselect',device),true);assert.equal(playHaptic('confirm',device),true);assert.deepEqual(calls,[10,6,16]);});
test('haptics disabled or unsupported',()=>{let calls=0;const device={vibrate(){calls++;return true;}};assert.equal(playHaptic('select',device,false),false);assert.equal(playHaptic('select',{}),false);assert.equal(playHaptic('select',null),false);assert.equal(playHaptic('unknown',device),false);assert.equal(calls,0);});
test('haptics rejected or throwing does not interrupt interaction',()=>{assert.equal(playHaptic('confirm',{vibrate(){return false;}}),false);assert.equal(playHaptic('confirm',{vibrate(){throw Error('blocked');}}),false);});

test('Tokyo date rolls over at JST midnight',()=>assert.equal(tokyoDateKey(new Date('2026-12-15T15:00:00Z')),'2026-12-16'));
test('date choices cross month and year boundaries',()=>assert.deepEqual(dateChoices('2026-12-31',3).map(d=>d.key),['2026-12-31','2027-01-01','2027-01-02']));
test('date filters combine with category',()=>{assert.equal(searchSpots(spots,{category:'つくる',date:'2026-12-17'}).length,0);assert.equal(searchSpots(spots,{category:'つくる',date:'2026-12-19'}).length,1);});
test('unknown schedule is not assumed to be open',()=>{assert.equal(matchesDate({},'2026-12-16'),false);assert.equal(matchesDate({},''),true);assert.equal(matchesDate({dates:['2026-12-16']},'2026-12-16'),true);});


 test("0歳からのコンサートをみる・きくで検索",()=>assert.equal(searchSpots(spots,{category:"みる・きく",query:"コンサート",age:0}).length,1));


test("画像は掲載許可と出典が揃った場合のみ利用",()=>{const {approvedImage}=require("../app.js");const sample={url:"https://example.com/p.webp",source_url:"https://example.com/source",permission:"approved",credit:"主催者",license:"掲載許可",alt:"展示"};assert.equal(approvedImage(sample).url,sample.url);assert.equal(approvedImage({...sample,permission:"pending"}),null);assert.equal(approvedImage({...sample,credit:""}),null);assert.equal(approvedImage({...sample,url:"javascript:alert(1)"}),null);assert.equal(approvedImage(null),null);});

test("公式リンクは有効なHTTPS URLのみ",()=>{const {officialLink}=require("../app.js");assert.equal(officialLink("https://example.com/event"),"https://example.com/event");for(const invalid of [null,"","javascript:alert(1)","http://example.com","https://user:pass@example.com","/event"])assert.equal(officialLink(invalid),null);});

test("設備の三値状態",()=>{const {facilityStatus}=require("../app.js");for(const v of [true,"yes"])assert.equal(facilityStatus(v).state,"available");for(const v of [false,"no"])assert.equal(facilityStatus(v).state,"unavailable");for(const v of [null,undefined,"unknown","false",0])assert.equal(facilityStatus(v).state,"unknown");});

test("非対応設備は横線で表示",()=>{const {facilityStatus}=require("../app.js");assert.equal(facilityStatus(false).label,"─");assert.equal(facilityStatus("unknown").label,"未確認");});

test("利用可能な設備は丸で表示",()=>{const {facilityStatus}=require("../app.js");assert.equal(facilityStatus(true).label,"〇");assert.equal(facilityStatus("yes").label,"〇");});

test("質問形式の屋内外と気分で絞り込み",()=>{const {guideChoices}=require("../app.js");assert.equal(guideChoices("").length,5);assert.equal(guideChoices("indoor").length,3);assert.equal(guideChoices("outdoor").length,2);assert.equal(searchSpots(spots,{setting:"indoor",mood:"aquarium"}).length,1);assert.equal(searchSpots(spots,{setting:"outdoor",mood:"aquarium"}).length,0);assert.equal(searchSpots(spots,{setting:"indoor",mood:"aquarium",date:"2026-12-16"}).length,0);});

test("施設の距離順と位置なしの登録順",()=>{const {distanceKm,nearbyFacilities,realFacilities}=require("../app.js");assert.equal(distanceKm({lat:35,lon:139},{lat:35,lon:139}),0);assert.equal(distanceKm(null,{lat:35,lon:139}),Infinity);assert.equal(realFacilities.length,10);const items=nearbyFacilities(realFacilities,"amusement",{lat:35.715,lon:139.795});assert.equal(items[0].id,"hanayashiki");assert.equal(nearbyFacilities(realFacilities,"aquarium",null).length,2);});
