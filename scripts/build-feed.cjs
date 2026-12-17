// Static RSS is an announcement archive, not a live reservation system.
const fs=require('node:fs');
const {spots,jpDate}=require('../app.js');
const home='https://tanoseesaw.github.io/kodomotto/';
const xml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const items=spots.filter(s=>s.status==='active'&&s.booking?.openDate&&s.booking.state!=='closed').sort((a,b)=>b.booking.openDate.localeCompare(a.booking.openDate)).map(s=>{
 const b=s.booking;
 const description=[s.area, '予約開始予定：'+jpDate(b.openDate)+(b.openTime?' '+b.openTime:'（時刻未確認）'),b.period||'',s.dates?'開催：'+s.dates.map(jpDate).join('、'):'','公式確認：'+jpDate(s.checked),'掲載時点の告知。満席・変更の場合があります。'].filter(Boolean).join('／');
 return '<item><title>'+xml(s.name)+'</title><link>'+xml(s.source)+'</link><guid isPermaLink="false">'+xml('kodomotto:'+s.id+':'+b.openDate)+'</guid><pubDate>'+new Date(s.checked+'T00:00:00+09:00').toUTCString()+'</pubDate><description>'+xml(description)+'</description></item>';
});
fs.writeFileSync('feed.xml','<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>こどもっと 予約開始情報</title><link>'+home+'#booking</link><description>公式情報を確認した時点の予約開始告知。空席・予約成立は保証しません。</description><language>ja</language>\n'+items.join('\n')+'\n</channel></rss>\n');
