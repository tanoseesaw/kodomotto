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

test("weather codes and missing forecast data",()=>{const {weatherKind,parseDailyWeather}=require("../app.js");assert.deepEqual(weatherKind(0),["sun","晴れ"]);assert.deepEqual(weatherKind(63),["rain","雨"]);assert.equal(weatherKind(null),null);assert.equal(weatherKind(999),null);assert.deepEqual(parseDailyWeather({time:["2026-12-16","2026-12-17","2026-12-18"],weather_code:[0,63,null],temperature_2m_max:[13.2,null,9]}),[{date:"2026-12-16",kind:"sun",label:"晴れ",high:13}]);assert.deepEqual(parseDailyWeather(null),[]);});

test("画像は掲載許可と出典が揃った場合のみ利用",()=>{const {approvedImage}=require("../app.js");const sample={url:"https://example.com/p.webp",source_url:"https://example.com/source",permission:"approved",credit:"主催者",license:"掲載許可",alt:"展示"};assert.equal(approvedImage(sample).url,sample.url);assert.equal(approvedImage({...sample,permission:"pending"}),null);assert.equal(approvedImage({...sample,credit:""}),null);assert.equal(approvedImage({...sample,url:"javascript:alert(1)"}),null);assert.equal(approvedImage(null),null);});
