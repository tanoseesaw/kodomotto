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

{
 const {todayRecommendations}=require("../app.js");
 const items=[{category:"みる・きく",weekdays:[3]},{category:"みる・きく",weekdays:[3]},{category:"つくる",dates:["2026-12-16"]},{category:"あそぶ",weekdays:[0]},{category:"あじわう"}];
 const result=todayRecommendations(items,"2026-12-16");
 require("node:assert/strict").equal(result.length,3);
 require("node:assert/strict").equal(new Set(result.map(s=>s.category)).size,2);
 require("node:assert/strict").ok(result.every(s=>items.indexOf(s)<3));
 require("node:assert/strict").deepEqual(todayRecommendations(items,"2026-12-17"),[]);
}

 test("0歳からのコンサートをみる・きくで検索",()=>assert.equal(searchSpots(spots,{category:"みる・きく",query:"コンサート",age:0}).length,1));
