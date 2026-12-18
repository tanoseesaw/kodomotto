const {test}=require('node:test');const assert=require('node:assert/strict');
const {elephantOutline,elephantBend,infoIcons,indoorIcon,matchesCategory,searchSpots,spots,playHaptic,tokyoDateKey,dateChoices,matchesDate,isVisible,bookingStatus,bookingAnnouncements}=require('../app.js');
const now=new Date('2026-12-18T09:00:00+09:00');
const search=opts=>searchSpots(spots,{now,...opts});
const byId=id=>spots.find(s=>s.id===id);
test('無料は家族双方が無料と確認したものだけ',()=>{assert.ok(search({query:'無料'}).length>=3);assert.ok(search({query:'無料'}).every(s=>s.familyFree));});
test('雨の日は屋内と確認したものだけ',()=>assert.ok(search({query:'雨の日'}).every(s=>s.indoor===true)));
test('複合条件',()=>assert.ok(search({query:'上野 恐竜',category:'みる・きく',age:3,stroller:true}).some(s=>s.id==='kahaku-standing')));
test('年齢条件は上限・下限と不明を区別',()=>{assert.ok(search({category:'あじわう',age:3}).some(s=>s.id==='galax-cook-jan'));assert.equal(search({category:'あじわう',age:5}).length,0);assert.equal(search({query:'消防車',age:3}).length,0);});
test('オムツ交換台ありの絞り込みは明示的な true のみ',()=>{assert.ok(search({diaper:true}).some(s=>s.id==='kahaku-standing'));assert.ok(search({diaper:true}).every(s=>s.diaper===true));assert.ok(!search({diaper:true}).some(s=>s.id==='fire-dezome-2027'));});
test('終了・閉店・受付終了・確認期限切れを除外',()=>{
 const base=byId('galax-cook-jan');
 for(const s of [{...base,status:'closed'},{...base,status:'cancelled'},{...base,booking:{state:'closed'}},{...base,checked:'2026-12-10'},{...base,dates:['2026-12-17']}])assert.equal(isVisible(s,now),false);
 assert.equal(isVisible({...byId('kahaku-standing'),checked:'2026-11-17'},now),false);
 assert.equal(isVisible({...base,checked:undefined},now),false);
});
test('予約開始日と開催日を混同しない',()=>{
 const s=byId('galax-cook-jan');assert.equal(bookingStatus(s,now).kind,'scheduled');
 assert.equal(matchesDate(s,'2026-12-19'),false);assert.equal(matchesDate(s,'2027-01-21'),true);
 assert.equal(bookingStatus(s,new Date('2026-12-19T10:00:00+09:00')).kind,'unknown');
 assert.equal(bookingStatus(s,new Date('2026-12-20T10:00:00+09:00')).kind,'unknown');
 assert.equal(bookingStatus({...s,booking:{state:'open',confirmedAt:'2026-12-17T08:00:00+09:00'}},now).kind,'unknown');
 assert.equal(bookingStatus({...s,booking:{state:'open',confirmedAt:'2026-12-18T08:00:00+09:00'}},now).kind,'open');
 assert.ok(bookingAnnouncements(spots,now).some(s=>s.id==='galax-cook-jan'));
});
test('予約不要・受付確認済フィルターは抽選と未確認を除外',()=>{assert.ok(search({ready:true}).length>0);assert.ok(search({ready:true}).every(s=>['none','open'].includes(bookingStatus(s,now).kind)));});
test('はたらくくるまを検索、警察体験を乗車と誤分類しない',()=>{assert.equal(search({query:'のりもの'})[0].id,'fire-dezome-2027');assert.equal(search({query:'白バイ'}).length,0);});
test('該当なし',()=>assert.equal(search({query:'zzzz'}).length,0));
test('haptics uses short distinct pulses',()=>{const calls=[];const device={vibrate(ms){calls.push(ms);return true;}};assert.equal(playHaptic('select',device),true);assert.equal(playHaptic('deselect',device),true);assert.equal(playHaptic('confirm',device),true);assert.deepEqual(calls,[10,6,16]);});
test('haptics disabled or unsupported',()=>{let calls=0;const device={vibrate(){calls++;return true;}};assert.equal(playHaptic('select',device,false),false);assert.equal(playHaptic('select',{}),false);assert.equal(playHaptic('select',null),false);assert.equal(playHaptic('unknown',device),false);assert.equal(calls,0);});
test('haptics rejected or throwing does not interrupt interaction',()=>{assert.equal(playHaptic('confirm',{vibrate(){return false;}}),false);assert.equal(playHaptic('confirm',{vibrate(){throw Error('blocked');}}),false);});
test('Tokyo date rolls over at JST midnight',()=>assert.equal(tokyoDateKey(new Date('2026-12-15T15:00:00Z')),'2026-12-16'));
test('date choices cross month and year boundaries',()=>assert.deepEqual(dateChoices('2026-12-31',3).map(d=>d.key),['2026-12-31','2027-01-01','2027-01-02']));
test('date filters combine with category',()=>{assert.equal(search({category:'つくる',date:'2026-12-18'}).length,0);assert.equal(search({category:'つくる',date:'2026-12-19'}).length,1);});
test('unknown schedule is not assumed to be open',()=>{assert.equal(matchesDate({},'2026-12-16'),false);assert.equal(matchesDate({},''),true);assert.equal(matchesDate({dates:['2026-12-16']},'2026-12-16'),true);});
test('all records have unique ids, official HTTPS source, checked date and separate facility id',()=>{assert.equal(new Set(spots.map(s=>s.id)).size,spots.length);for(const s of spots){assert.match(s.source,/^https:\/\//);assert.match(s.checked,/^\d{4}-\d{2}-\d{2}$/);assert.ok(s.facilityId);}});

test('information pictograms use dedicated monochrome diaper, calendar and ticket symbols',()=>{assert.equal(new Set(Object.values(infoIcons)).size,Object.keys(infoIcons).length);for(const icon of ['pin','adult','child','free','indoor','outdoor','indoorOutdoor','stroller','diaper','calendar','ticket']) {assert.ok(infoIcons[icon]); assert.match(infoIcons[icon],/^<(circle|path) /); assert.doesNotMatch(infoIcons[icon],/fill="(?!none|currentColor)|stroke="(?!currentColor)/);}assert.ok(infoIcons.diaper.includes('<circle'));});
test('unknown indoor/outdoor does not use a confirmed indoor icon',()=>{assert.equal(indoorIcon(true),'indoor');assert.equal(indoorIcon(false),'outdoor');assert.equal(indoorIcon(undefined),'indoorOutdoor');assert.equal(indoorIcon(null),'indoorOutdoor');});

test('興味の入口は主カテゴリーと横断し、水族館・動物園の両方を表示',()=>{const animals=search({category:'どうぶつ'});assert.ok(animals.some(s=>s.id==='kasai-aquarium'));assert.ok(animals.some(s=>s.id==='ueno-zoo'));assert.ok(animals.every(s=>s.topics.includes('どうぶつ')));assert.ok(animals.every(s=>s.category==='みる・きく'));assert.ok(search({category:'どうぶつ',query:'さかな'}).some(s=>s.id==='kasai-aquarium'));});
test('のりものは車両展示と鉄道施設を含み、車両が未確認の警察イベントは含めない',()=>{const vehicles=search({category:'のりもの'});for(const id of ['fire-dezome-2027','tobu-museum','subway-museum'])assert.ok(vehicles.some(s=>s.id===id));assert.ok(!vehicles.some(s=>s.id==='hikarigaoka-police-2027'));assert.ok(search({category:'のりもの',diaper:true}).every(s=>s.diaper===true));assert.ok(search({category:'のりもの',date:'2027-01-06'}).some(s=>s.id==='fire-dezome-2027'));assert.equal(matchesCategory({},'のりもの'),false);});

test('象の胴体と鼻は単一閉じたパス、変形しても固定部分は動かない',()=>{const base=elephantOutline(), poses=[-1,-.5,0,.5,1].map(elephantOutline);for(const path of poses){assert.equal((path.match(/M/g)||[]).length,1);assert.ok(path.startsWith('M21 87V49C21 23 40 9 63 9C83 9 98 24 98 48'));assert.ok(path.endsWith('Q82 68 81 65V87H66V67H43V87Z'));assert.doesNotMatch(path,/NaN|Infinity/);}assert.notEqual(poses[0],base);assert.notEqual(poses[4],base);assert.equal(elephantOutline(2),poses[4]);assert.equal(elephantOutline(-2),poses[0]);});
test('象の鼻の補間はタップの開始と終端を滑らかに接続',()=>{const poses=[[0,0],[.28,1],[.64,-.8],[1,0]];assert.equal(elephantBend(0,poses),0);assert.equal(elephantBend(.28,poses),1);assert.ok(Math.abs(elephantBend(.64,poses)+.8)<1e-9);assert.ok(Math.abs(elephantBend(1,poses))<1e-9);});

test('大人と子どものピクトグラムは頭部位置・比率で区別し、同じ足元に揃える',()=>{const a=infoIcons.adult,c=infoIcons.child;const circle=icon=>{const m=icon.match(/cy="([0-9.]+)" r="([0-9.]+)"/);return {y:Number(m[1]),r:Number(m[2])};};const adult=circle(a),child=circle(c);assert.ok(child.y-adult.y>=5);assert.ok(child.r>=adult.r);assert.notEqual(a,c);assert.ok((23-(child.y-child.r))/(23-(adult.y-adult.r))<.77);});

test('東京と近郊を切り替え、県名や施設名で検索できる',()=>{
 const tokyo=search({region:'東京都'});assert.ok(tokyo.every(s=>s.prefecture==='東京都'));
 for(const [region,id] of [['埼玉県','railway-museum'],['神奈川県','keikyu-museum'],['千葉県','poppo-hill']]){
  assert.ok(search({region,category:'のりもの'}).some(s=>s.id===id));assert.ok(search({region}).every(s=>s.prefecture===region));assert.ok(!tokyo.some(s=>s.id===id));
 }
 assert.equal(search({region:'all'}).length,search({}).length);
 assert.ok(search({query:'埼玉県 鉄道博物館'}).some(s=>s.id==='railway-museum'));
});
test('警察・消防・郵便の施設は移転や展示内容を反映し、閉館予定を過ぎた施設は除外',()=>{
 assert.match(byId('police-museum').address,/五反田/);
 assert.ok(search({query:'消防車',category:'のりもの'}).some(s=>s.id==='fire-museum'));
 assert.ok(search({query:'郵便局'}).some(s=>s.id==='postal-museum'));
 assert.ok(!search({category:'のりもの'}).some(s=>s.id==='postal-museum'));
 assert.equal(isVisible({...byId('denbus-museum'),checked:'2027-03-01'},new Date('2027-03-01T10:00:00+09:00')),false);
 assert.equal(matchesDate({...byId('denbus-museum'),alwaysOpen:true},'2027-03-01'),false);
});
test('状況別おすすめを撤回しても検索と地域は独立して動作する',()=>{
 const {recommendSpots}=require('../app.js');
 assert.equal(recommendSpots,undefined);
 assert.ok(search({query:'雨の日',region:'東京都'}).every(s=>s.indoor===true&&s.prefecture==='東京都'));
});
test('大学祭の開催実績は通常の体験検索に混ぜない',()=>{
 const html=require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
 for(const name of ['東京藝術大学 藝祭','電気通信大学 調布祭','東京農工大学 農工祭（府中）'])assert.ok(html.includes(name));
 assert.ok(html.includes('開催実績（終了）'));assert.ok(html.includes('次回日程・料金・対象年齢・予約：未確認'));
 assert.ok(!html.includes('data-mood='));
 assert.equal(search({query:'大学祭'}).length,0);
 const sources=require('../agent/sources.json');
 assert.equal(sources.filter(s=>s.id.startsWith('university-')).length,3);
});

test('予約機会を開催日から独立させ、次の受付が近い順に表示',()=>{
 const {bookingActions,bookingAnnouncements,nextBookingAction}=require('../app.js');
 const a=bookingAnnouncements(spots,now);
 assert.equal(a[0].id,'galax-cook-jan');
 assert.equal(nextBookingAction(byId('galax-cook-jan'),now).date,'2026-12-19');
 assert.deepEqual(bookingActions(byId('water-blizzard-2027')).map(a=>a.start),['10:00','12:30']);
 assert.deepEqual(bookingActions(byId('fire-dezome-2027')).map(a=>[a.start,a.end]),[['10:30','11:00'],['12:30','13:00']]);
 assert.equal(a.at(-1).id,'compass-2027-01');
});
test('抽選締切・当日整理券・抽選の絞り込み、締切の経過',()=>{
 const {bookingAnnouncements,bookingDetails,nextBookingAction,bookingStatus}=require('../app.js');
 const lottery=bookingAnnouncements(spots,now,'lottery');
 assert.ok(lottery.some(s=>s.id==='koto-bird-2027'));assert.ok(lottery.some(s=>s.id==='fire-dezome-2027'));
 assert.ok(!lottery.some(s=>s.id==='water-blizzard-2027'));
 assert.ok(bookingAnnouncements(spots,now,'onsite').some(s=>s.id==='water-blizzard-2027'));
 assert.match(bookingDetails(byId('koto-bird-2027')).join(' '),/締切.*2026年12月20日.*時刻未確認/);
 assert.equal(bookingStatus(byId('koto-bird-2027'),new Date('2026-12-21T00:00:00+09:00')).kind,'closed');
 assert.equal(nextBookingAction(byId('fire-dezome-2027'),new Date('2027-01-06T11:01:00+09:00')).start,'12:30');
 assert.equal(nextBookingAction(byId('fire-dezome-2027'),new Date('2027-01-06T13:01:00+09:00')),undefined);
 assert.equal(nextBookingAction(byId('water-blizzard-2027'),new Date('2027-01-17T11:01:00+09:00')).start,'12:30'); // A future distribution takes priority; earlier ticket stock is unknown.
});
test('トップでは申込み情報を開催日検索より先に表示',()=>{
 const html=require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
 assert.ok(html.indexOf('id="booking"')<html.indexOf('id="categories"'));
 assert.ok(html.includes('当日整理券・受付'));
});

test('たいけん手帳は9分野、1・3・5回で星、5回以降も積算する',()=>{
 const {notebookSummary,notebookStars,cleanNotebookEntries}=require('../app.js');
 assert.deepEqual([0,1,2,3,4,5,8].map(notebookStars),[0,1,1,2,2,3,3]);
 const entries=Array.from({length:6},(_,i)=>({id:String(i),kind:'科学',title:'実験',date:'2000-01-01'}));
 const summary=notebookSummary(entries);
 assert.equal(summary.length,9);assert.equal(summary[0].count,6);assert.equal(summary[0].stars,3);
 assert.equal(summary[1].count,0);assert.equal(cleanNotebookEntries([...entries,entries[0],{id:'bad',kind:'科学',title:'未来',date:'2099-01-01'},{id:'bad2',kind:'未知',title:'無効',date:'2026-12-18'}],'2026-12-18').length,6);
});

test('地域の図書館体験は開催日ではなく受付開始日に案内する',()=>{
 const {nextBookingAction,bookingDetails}=require('../app.js');
 const s=byId('taito-baby-book-asakusabashi');
 assert.equal(nextBookingAction(s,now).date,'2026-12-25');
 assert.equal(nextBookingAction(s,now).start,'09:30');
 assert.equal(matchesDate(s,'2026-12-25'),false);
 assert.equal(matchesDate(s,'2027-01-16'),true);
 assert.ok(search({query:'図書館',age:0}).some(s=>s.id==='taito-baby-book-asakusabashi'));
 assert.ok(!search({query:'図書館',age:3}).some(s=>s.id==='taito-baby-book-asakusabashi'));
 assert.match(s.ageLabel,/6か月〜1歳6か月/);
 assert.match(s.ageLabel,/台東区在住/);
 assert.ok(bookingDetails(byId('taito-baby-book-nihonzutsumi')).join(' ').includes('時刻未確認'));
 assert.equal(bookingStatus(byId('taito-baby-book-taito'),now).kind,'scheduled');
});
test('満員の映画会、次回未発表の市場体験は通常検索・受付案内に出さない',()=>{
 assert.equal(isVisible(byId('taito-winter-film'),now),false);
 assert.ok(!bookingAnnouncements(spots,now).some(s=>s.id==='taito-winter-film'));
 assert.equal(search({query:'アンパンマン'}).length,0);
 assert.equal(search({query:'冷凍庫'}).length,0);
});
test('図書館や市場の公式情報源を監視する',()=>{
 const sources=require('../agent/sources.json');
 assert.ok(sources.some(s=>s.id==='library-taito-baby'&&s.library_focus));
 assert.ok(sources.some(s=>s.id==='market-adachi'&&s.market_focus));
 assert.ok(sources.some(s=>s.id==='market-metropolitan'&&s.market_focus));
});

test('無料・低額優先、同じ価格帯では公共・大企業グループ優先',()=>{
 const {affordabilityPriority,compareEditorialPriority}=require('../app.js');
 const list=search({});
 assert.ok(list[0].familyFree);
 assert.ok(list.every((s,i)=>i===0||compareEditorialPriority(list[i-1],s)<=0));
 assert.equal(affordabilityPriority({familyFree:false,priorityFeeYen:1000}),1);
 assert.equal(affordabilityPriority({familyFree:false,priorityFeeYen:1001}),2);
 assert.equal(affordabilityPriority({adultLabel:'無料',childLabel:'未確認'}),2);
 assert.equal(affordabilityPriority(byId('koto-bird-2027')),2); // entry price alone does not verify programme cost
 const free={familyFree:true};
 assert.ok(compareEditorialPriority({...free,organizerPriority:'public'},free)<0);
 assert.ok(compareEditorialPriority({...free,organizerPriority:'major-group'},free)<0);
 assert.ok(compareEditorialPriority(free,{priorityFeeYen:500,organizerPriority:'public'})<0);
});
test('営業・撮影・宗教の企画や未確認は一覧から除外し、付随の撮影は保持',()=>{
 const source=byId('galax-cook-jan');
 for(const editorialKind of ['portrait-session','sales-solicitation','religious-activity','religion-unconfirmed','commercial-unconfirmed']){
  const event={...source,editorialKind};
  assert.equal(isVisible(event,now),false);
  assert.equal(searchSpots([event],{now}).length,0);
  assert.equal(bookingAnnouncements([event],now).length,0);
 }
 assert.ok(search({query:'警察'}).some(s=>s.id==='hikarigaoka-police-2027'));
 assert.equal(isVisible({...source,name:'町内会クリスマス会'},now),true);
});
test('予約の時刻を料金より優先し、同時刻なら無料優先',()=>{
 const b=byId('galax-cook-jan');
 const paid={...b,id:'a',familyFree:false};
 const free={...b,id:'z',familyFree:true};
 assert.deepEqual(bookingAnnouncements([paid,free],now).map(s=>s.id),['z','a']);
 const later={...free,booking:{...free.booking,openTime:'10:00'}};
 assert.deepEqual(bookingAnnouncements([paid,later],now).map(s=>s.id),['a','z']);
});

test('会場欄は体験名と別に施設名を表示し、実際の会場が優先する',()=>{
 const {venueLabel}=require('../app.js');
 assert.equal(venueLabel(byId('water-blizzard-2027')),'会場：東京都水の科学館（有明）');
 assert.equal(venueLabel(byId('koto-bird-2027')),'会場：清澄庭園');
 assert.match(venueLabel(byId('taito-baby-book-asakusabashi')),/浅草橋区民館 6階和室/);
 assert.match(venueLabel(byId('taito-winter-film')),/生涯学習センター2階 ミレニアムホール/);
 assert.equal(venueLabel({area:'台東区'}),'会場：未確認（台東区）');
 const artificial={...byId('galax-cook-jan'),venue:'別の実会場'};
 assert.ok(searchSpots([artificial],{query:'別の実会場',now}).length);
 const code=require('node:fs').readFileSync(require('node:path').join(__dirname,'../app.js'),'utf8');
 assert.match(code,/article\.append\(cardDetail\("pin",venueLabel\(s\),"facility-name"\)\)/);
 const html=require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
 assert.equal((html.match(/class="facility-name"/g)||[]).length,7);
 assert.match(html,/会場：マクドナルドの実施店舗（店舗未指定）/);
});
