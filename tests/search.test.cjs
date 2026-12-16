const {test}=require('node:test');const assert=require('node:assert/strict');const {searchSpots,childPrice,spots}=require('../app.js');
test('無料は家族双方が無料',()=>assert.equal(searchSpots(spots,{query:'無料'}).length,1));
test('雨の日は屋内',()=>assert.ok(searchSpots(spots,{query:'雨の日'}).every(s=>s.indoor)));
test('複合条件',()=>assert.equal(searchSpots(spots,{query:'上野 恐竜',category:'みる',age:3,stroller:true}).length,1));
test('年齢制限',()=>assert.equal(searchSpots(spots,{category:'つくる',age:2}).length,0));
test('6歳未満無料、6歳は有料',()=>{assert.equal(childPrice(spots[0],5),0);assert.equal(childPrice(spots[0],6),300);});
test('該当なし',()=>assert.equal(searchSpots(spots,{query:'zzzz'}).length,0));