// Static RSS is an announcement archive, not a live reservation system.
const fs=require('node:fs');
const {venueLabel,spots,jpDate,bookingActions,bookingDetails,meetsEditorialPolicy,compareEditorialPriority}=require('../app.js');
const home='https://tanoseesaw.github.io/kodomotto/';
const xml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const items=spots.filter(s=>meetsEditorialPolicy(s)&&s.status==='active'&&bookingActions(s).length&&s.booking.state!=='closed').sort((a,b)=>(bookingActions(a)[0].date+(bookingActions(a)[0].start||"99:99")).localeCompare(bookingActions(b)[0].date+(bookingActions(b)[0].start||"99:99"))||compareEditorialPriority(a,b)).map(s=>{
 const description=[venueLabel(s),...bookingDetails(s),s.booking.method||'',s.dates?'開催：'+s.dates.map(jpDate).join('、'):'','公式確認：'+jpDate(s.checked),'掲載時点の告知。満席・変更の場合があります。'].filter(Boolean).join('／');
 return '<item><title>'+xml(s.name)+'</title><link>'+xml(s.source)+'</link><guid isPermaLink="false">'+xml('kodomotto:'+s.id+':'+bookingActions(s)[0].date)+'</guid><pubDate>'+new Date(s.checked+'T00:00:00+09:00').toUTCString()+'</pubDate><description>'+xml(description)+'</description></item>';
});
fs.writeFileSync('feed.xml','<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>こどもっと 予約・抽選・整理券</title><link>'+home+'#booking</link><description>公式確認時点の参加申込や整理券・抽選等の告知。空席・予約成立は保証しません。</description><language>ja</language>\n'+items.join('\n')+'\n</channel></rss>\n');
