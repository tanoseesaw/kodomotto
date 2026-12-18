"use strict";
// Approved data: facilities and individual programmes are maintained separately.
// Official evidence checked on 2026-12-18; unknown details are deliberately omitted.
const facilities={
 kahaku:{area:"上野",facility:"国立科学博物館",indoor:true,stroller:true,diaper:true,accessUrl:"https://www.kahaku.go.jp/riyou/kannai-guide/accessibility.html"},
 kasai:{area:"葛西",facility:"葛西臨海水族園",indoor:true,stroller:true,diaper:true,accessUrl:"https://www.tokyo-zoo.net/kasai/visitor-info/infant-care/index.html"},
 kiyosumi:{area:"清澄庭園",facility:"清澄庭園",indoor:false},
 water:{area:"有明",facility:"東京都水の科学館",indoor:true},
 toy:{area:"四谷",facility:"東京おもちゃ美術館",indoor:true,stroller:false,strollerNote:"入口で折りたたみ・預ける",diaper:true,accessUrl:"https://art-play.or.jp/ttm/guide/plan-baby/"},
 ueno:{area:"上野",facility:"上野恩賜公園",indoor:false},
 galax:{area:"西新井",facility:"ギャラクシティ",accessUrl:"https://www.galaxcity.jp/faq/"},
 tnm:{area:"上野",facility:"東京国立博物館",diaper:true,stroller:true,accessUrl:"https://www.tnm.jp/modules/r_free_page/index.php?id=2670&lang=ja"},
 ariake:{area:"有明",facility:"有明ガーデン"},
 hikari:{area:"練馬・光が丘",facility:"光が丘区民センター",indoor:true},
 uenozoo:{area:"上野",facility:"上野動物園",indoor:false,stroller:true,diaper:true,accessUrl:"https://www.tokyo-zoo.net/ueno/visitor-info/infant-care/index.html"},
 subway:{area:"葛西",address:"東京都江戸川区東葛西6-3-1",facility:"地下鉄博物館",indoor:true,stroller:true,diaper:true,accessUrl:"https://chikahaku.jp/about/faq.html"},
 tobumuseum:{area:"東向島",facility:"東武博物館",indoor:true,diaper:true,accessUrl:"https://www.tobu.co.jp/museum/recommend/forkids/"},
 teppaku:{area:"埼玉・大宮",prefecture:"埼玉県",address:"埼玉県さいたま市大宮区大成町3-47",facility:"鉄道博物館",indoor:true,stroller:true,strollerNote:"館内利用可・貸出あり（有料）",accessUrl:"https://www.railway-museum.jp/information/pdf/floor_guide.pdf"},
 keikyu:{area:"神奈川・横浜",prefecture:"神奈川県",address:"神奈川県横浜市西区高島1-2-8",facility:"京急ミュージアム",indoor:true,diaperNote:"交換スペースあり（台の仕様は未確認）",accessUrl:"https://www.keikyu.co.jp/museum/"},
 denbus:{area:"神奈川・宮崎台",prefecture:"神奈川県",address:"神奈川県川崎市宮前区宮崎2-10-12",facility:"電車とバスの博物館",indoor:true,stroller:false,strollerNote:"入口で預ける（館内利用不可）",accessUrl:"https://denbus.jp/qa.html"},
 police:{area:"五反田",address:"東京都品川区西五反田7-22-17 TOCビル3階",facility:"ポリスミュージアム",indoor:true},
 firemuseum:{area:"四谷三丁目",address:"東京都新宿区四谷3-10",facility:"消防博物館",indoor:true,diaper:true,accessUrl:"https://www.tfd.metro.tokyo.lg.jp/content/000083455.pdf"},
 postal:{area:"押上",address:"東京都墨田区押上1-1-2 東京ソラマチ9階",facility:"郵政博物館",indoor:true},
 poppo:{area:"千葉・いすみ",prefecture:"千葉県",address:"千葉県いすみ市作田1298",facility:"ポッポの丘",indoor:false},
 taitocentral:{area:"台東区・中央図書館",facility:"台東区立中央図書館",indoor:true},
 asakusabashi:{area:"浅草橋",facility:"浅草橋区民館 6階和室",indoor:true},
 nihonzutsumi:{area:"日本堤",facility:"日本堤子ども家庭支援センター",indoor:true},
 taitosupport:{area:"台東",facility:"台東子ども家庭支援センター",indoor:true},
 kotobuki:{area:"寿",facility:"寿子ども家庭支援センター",indoor:true},
 yuinomori:{area:"荒川区",facility:"ゆいの森あらかわ",indoor:true},
 negishi:{area:"根岸",facility:"根岸社会教育館ホール",indoor:true},
 ogu:{area:"荒川区・尾久",facility:"尾久図書館",indoor:true}
};
const records=[
 {id:"water-blizzard-2027",facilityId:"water",name:"体感！南極ブリザード",category:"みる・きく",tags:"科学 実験 水 整理券",ageLabel:"小学生以下と保護者",dates:["2027-01-17"],time:"11:00〜／13:30〜",booking:{state:"ticket",type:"onsite-ticket",method:"当日先着、1階インフォメーションで配布。各回60名、なくなり次第終了。1人4枚まで。",slots:[{date:"2027-01-17",start:"10:00",label:"11:00の回"},{date:"2027-01-17",start:"12:30",label:"13:30の回"}]},note:"配布前に待機列が定員に達する場合あり。入館無料、体験料金は未確認。",source:"https://www.mizunokagaku.jp/event/270117_nankyoku_blizzard/"},
 {id:"koto-bird-2027",facilityId:"kiyosumi",name:"わくわく生きものたんけん隊 ～清澄庭園編～",category:"みる・きく",topics:["どうぶつ"],tags:"自然 野鳥 観察 抽選",ageLabel:"年長児〜小学生と保護者",adultLabel:"入園料150円",childLabel:"入園無料",freeAge:"子ども入園無料",dates:["2027-01-23"],time:"9:30〜11:30",booking:{state:"unknown",type:"advance-lottery",endDate:"2026-12-20",endNote:"必着・WEB締切時刻未確認",resultNotice:"当選者に開催1週間前までに通知を郵送",method:"窓口（9:30〜16:30、休館日除く）・郵送・WEB。区内在住優先、12組24人。"},note:"乳幼児の同伴不可。",source:"https://www.city.koto.lg.jp/380291/ekokkuru/event/r8/1/270123_wakuwakukiyozumi.html"},
 {id:"kahaku-standing",facilityId:"kahaku",name:"国立科学博物館（常設展）",category:"みる・きく",tags:"恐竜 科学 博物館",min:0,ageLabel:"年齢制限なし",adultLabel:"630円",childLabel:"高校生以下無料",freeAge:"高校生以下",booking:{state:"unknown",method:"利用案内を確認"},source:"https://www.kahaku.go.jp/riyou/nyukan-annai/"},
 {id:"kasai-aquarium",facilityId:"kasai",name:"葛西臨海水族園",category:"みる・きく",topics:["どうぶつ"],tags:"水族館 魚 さかな ペンギン",min:0,ageLabel:"年齢制限なし",adultLabel:"700円",childLabel:"中学生250円（都内在住・在学は無料）",freeAge:"小学生以下無料",booking:{state:"unknown",method:"利用案内を確認"},source:"https://www.tokyo-zoo.net/kasai/plan_your_visit/tickets/index.html"},
 {id:"water-museum",facilityId:"water",name:"東京都水の科学館",category:"みる・きく",tags:"水 科学 博物館",adultLabel:"無料",childLabel:"無料",freeAge:"全員無料",familyFree:true,booking:{state:"unknown",method:"利用案内を確認"},source:"https://www.mizunokagaku.jp/about/"},
 {id:"toy-museum",facilityId:"toy",name:"東京おもちゃ美術館",category:"あそぶ",tags:"木のおもちゃ 室内遊び場",min:0,ageLabel:"乳児から",adultLabel:"前売1,200円／当日1,500円",childLabel:"前売900円／当日1,100円（6か月〜小学生）",freeAge:"6か月未満無料",booking:{state:"unknown",method:"前売・当日券の案内を確認"},source:"https://www.art-play.or.jp/ttm/info/"},
 {id:"ueno-park",facilityId:"ueno",name:"上野恩賜公園",category:"あそぶ",tags:"公園 のんびり 散歩",min:0,ageLabel:"年齢制限なし",adultLabel:"無料（一部施設は有料）",childLabel:"無料（一部施設は有料）",freeAge:"公園入園無料",familyFree:true,alwaysOpen:true,booking:{state:"none",method:"公園入園は予約不要"},source:"https://www.tokyo-park.or.jp/park/ueno/"},
 {id:"compass-2027-01",facilityId:"kahaku",name:"親と子のたんけんひろば コンパス",category:"あそぶ",tags:"科学 親子 恐竜",min:0,max:11,ageLabel:"0歳〜小学6年生と18歳以上の保護者（主に4〜6歳）",adultLabel:"300円＋入館料630円",childLabel:"2歳以上300円",freeAge:"0〜1歳無料・要予約",booking:{state:"scheduled",type:"advance",method:"事前予約",openDate:"2026-12-01",openTime:"12:00",period:"2027年1月分",expiresOn:"2027-01-31"},source:"https://web.kahaku.go.jp/learning/compass/ticket.php",extraUrl:"https://www.kahaku.go.jp/learning/compass/index.php",expiresOn:"2027-01-31"},
 {id:"galax-craft-dec",facilityId:"galax",name:"工作教室（12月の休日・祝日）",category:"つくる",tags:"工作 親子",ageLabel:"未就学児は保護者同伴",indoor:true,adultLabel:"無料",childLabel:"無料",freeAge:"全員無料",familyFree:true,dates:["2026-12-19","2026-12-20","2026-12-26","2026-12-27","2026-12-28","2026-12-29","2026-12-30","2026-12-31"],time:"10:00〜12:00／13:30〜16:00",booking:{state:"none",method:"当日参加"},source:"https://www.galaxcity.jp/future-creation-hall/event/20261231-009397.html"},
 {id:"galax-cook-jan",facilityId:"galax",name:"親子料理 大根のつかいきり",category:"あじわう",tags:"料理 食育 親子",min:2,max:4,ageLabel:"2〜4歳と保護者",indoor:true,adultLabel:"個別内訳なし",childLabel:"個別内訳なし",note:"公式の参加費：1,200円",dates:["2027-01-21"],time:"10:30〜13:00",booking:{state:"scheduled",type:"advance",method:"電話または1階図書受付カウンター。受付時間9:00〜20:00（休館日除く）",openDate:"2026-12-19",openTime:"09:00",openNote:"公式受付時間の開始時刻",expiresOn:"2027-01-21"},source:"https://galaxcity.jp/future-creation-hall/event/20270121-009374.html"},
 {id:"galax-exercise-jan",facilityId:"galax",name:"Let's おやこ☆ビクス",category:"あそぶ",tags:"運動 体操 親子",min:1,max:2,ageLabel:"1〜2歳と保護者",indoor:true,adultLabel:"無料",childLabel:"無料",familyFree:true,freeAge:"全員無料",dates:["2027-01-26"],time:"13:30〜14:30",booking:{state:"scheduled",type:"advance",method:"開始日は電話受付のみ。受付時間9:00〜20:00（休館日除く）、定員到達で終了。",openDate:"2026-12-20",openTime:"09:00",openNote:"公式受付時間の開始時刻",expiresOn:"2027-01-26"},source:"https://galaxcity.jp/future-creation-hall/event/20270126-009342.html"},
 {id:"tnm-kids",facilityId:"tnm",name:"トーハク プチ・キッズデー",category:"みる・きく",tags:"博物館 美術 赤ちゃん 親子",min:0,max:14,ageLabel:"0歳〜中学生と保護者",dates:["2026-12-20","2027-01-24","2027-02-28","2027-03-28"],adultLabel:"公式案内を確認",childLabel:"公式案内を確認",booking:{state:"unknown",method:"各催しの参加方法を確認"},source:"https://www.tnm.jp/modules/r_event/index.php?cid=15&controller=list&lang=ja"},
 {id:"fire-dezome-2027",facilityId:"ariake",name:"東京消防出初式 広報展示",category:"みる・きく",topics:["のりもの"],tags:"のりもの はたらくくるま 消防車 はしご車 救急車 乗車 防災",ageLabel:"乗車の年齢条件は公式確認",adultLabel:"展示無料",childLabel:"展示無料",freeAge:"展示無料（乗車条件は要確認）",familyFree:true,dates:["2027-01-06"],time:"10:00〜15:00",booking:{state:"lottery",type:"onsite-lottery",method:"はしご車の体験乗車は当日抽選。有明ガーデンパーク、合計100組。",slots:[{date:"2027-01-06",start:"10:30",end:"11:00",label:"体験11:00〜12:00"},{date:"2027-01-06",start:"12:30",end:"13:00",label:"体験13:00〜14:30"}]},note:"車両展示・はしご車乗車体験。別会場の式典とは異なります。乗車条件・写真撮影可否は公式確認。",source:"https://ariake.shopping-sumitomo-rd.com/event/6220/",extraUrl:"https://www.bousaishikai.jp/event/view/1060"},
 {id:"hikarigaoka-police-2027",facilityId:"hikari",name:"110番の日 ミニミニ警察博物館",category:"みる・きく",tags:"警察 お仕事 制服 指紋 体験",ageLabel:"制服は身長100〜140cm",adultLabel:"無料",childLabel:"無料",familyFree:true,freeAge:"全員無料",dates:["2027-01-07"],time:"10:00〜12:00",booking:{state:"none",type:"onsite-firstcome",method:"指紋採取は当日先着50人。受付時刻は未確認。",slots:[{date:"2027-01-07",label:"指紋採取"}]},note:"制服試着・ピーポくんとの撮影。パトカー・白バイの乗車告知は未確認。",source:"https://www.keishicho.metro.tokyo.lg.jp/about_mpd/shokai/ichiran/kankatsu/hikarigaoka/about_ps/110_mini.html"},
 {id:"ueno-zoo",facilityId:"uenozoo",name:"上野動物園",category:"みる・きく",topics:["どうぶつ"],tags:"動物園 動物 どうぶつ 生き物",min:0,ageLabel:"乳幼児も入園可",adultLabel:"600円",childLabel:"中学生200円（都内在住・在学は無料）",freeAge:"小学6年生まで無料",booking:{state:"none",method:"通常の入園券（個人）"},note:"主に屋外、一部屋内展示。",source:"https://www.tokyo-zoo.net/ueno/visitor-info/tickets/"},
 {id:"subway-museum",facilityId:"subway",name:"地下鉄博物館",category:"みる・きく",topics:["のりもの"],tags:"地下鉄 電車 鉄道 車両 博物館 運転シミュレーター",min:0,ageLabel:"乳児も入館可",adultLabel:"220円",childLabel:"4歳〜中学生100円",freeAge:"4歳未満無料",booking:{state:"unknown",method:"入館・体験の案内を公式確認"},source:"https://chikahaku.jp/about/"},
 {id:"tobu-museum",facilityId:"tobumuseum",name:"東武博物館",category:"みる・きく",topics:["のりもの"],tags:"鉄道 電車 バス SL 博物館 シミュレーター",min:0,ageLabel:"乳幼児も入館可",adultLabel:"200円",childLabel:"4歳〜中学生100円",freeAge:"4歳未満無料",booking:{state:"unknown",method:"入館・体験の案内を公式確認"},source:"https://www.tobu.co.jp/museum/guide/open/"},
 {id:"railway-museum",facilityId:"teppaku",name:"鉄道博物館（てっぱく）",category:"みる・きく",topics:["のりもの"],tags:"鉄道 博物館 新幹線 電車 SL 車両 運転シミュレーター",min:0,ageLabel:"乳幼児も入館可",adultLabel:"当日1,600円／前売1,500円",childLabel:"小中高生 当日600円／前売500円・3歳〜未就学児 当日300円／前売200円",freeAge:"3歳未満無料",booking:{state:"none",method:"一般入館は当日券あり。体験ごとに参加条件・予約あり"},note:"10:00〜17:00／原則火曜・年末年始休館。2027年4月1日から成人料金改定予定。",source:"https://www.railway-museum.jp/",extraUrl:"https://www.railway-museum.jp/news/pdf/20261202_2.pdf"},
 {id:"keikyu-museum",facilityId:"keikyu",name:"京急ミュージアム",category:"みる・きく",topics:["のりもの"],tags:"電車 鉄道 京急 バス 運転台 ジオラマ",min:0,ageLabel:"入館は乳幼児も可・体験ごとに条件あり",adultLabel:"入館無料",childLabel:"入館無料",freeAge:"全員無料（一部体験有料）",familyFree:true,booking:{state:"none",method:"入館予約不要。鉄道シミュレーション・マイ車両工場は別途事前予約"},note:"実物車両の展示、バス運転台、ジオラマ。10:00〜16:30／原則火曜・年末年始休館。",source:"https://www.keikyu.co.jp/museum/",extraUrl:"https://www.keikyu.co.jp/museum/assets/museum_information_01.pdf"},
 {id:"denbus-museum",facilityId:"denbus",name:"電車とバスの博物館",category:"みる・きく",topics:["のりもの"],tags:"鉄道 電車 バス 東急 博物館 シミュレーター",min:0,ageLabel:"乳幼児も入館可",adultLabel:"200円（高校生以上）",childLabel:"3歳〜中学生100円",freeAge:"3歳未満無料",booking:{state:"none",method:"一般入館券はA棟正面で販売。体験は別途条件確認"},note:"2027年3月1日から休館予定。現在B棟は閉鎖中。10:00〜16:30／原則木曜休館。",expiresOn:"2027-02-28",source:"https://www.denbus.jp/info.html",extraUrl:"https://www.tokyu.co.jp/company/information/detail/62636.html"},
 {id:"police-museum",facilityId:"police",name:"ポリスミュージアム（警察博物館）",category:"みる・きく",topics:["のりもの"],tags:"警察 博物館 警察車両 はたらくくるま 制服 おしごと",adultLabel:"無料",childLabel:"無料",freeAge:"全員無料",familyFree:true,booking:{state:"unknown",method:"入館条件は公式確認・混雑時入館制限あり"},note:"京橋から五反田へ移転済み。警察車両の展示あり。乗車・撮影・個別車種は要確認。9:30〜16:00、原則月曜・年末年始休館。",source:"https://www.keishicho.metro.tokyo.lg.jp/about_mpd/welcome/welcome/museum.html",extraUrl:"https://www.keishicho.metro.tokyo.lg.jp/about_mpd/welcome/welcome/museum_tour.html"},
 {id:"fire-museum",facilityId:"firemuseum",name:"消防博物館",category:"みる・きく",topics:["のりもの"],tags:"消防車 消防 ヘリコプター はたらくくるま 防災 博物館 おしごと",adultLabel:"無料",childLabel:"無料",freeAge:"全員無料",familyFree:true,booking:{state:"unknown",method:"利用案内・体験の参加条件は公式確認"},note:"歴代消防車・ヘリコプター等の展示。乗車や記念撮影の可否は要確認。9:30〜17:00／原則月曜・年末年始休館。",source:"https://www.gotokyo.org/jp/spot/996/index.html",extraUrl:"https://www.tfd.metro.tokyo.lg.jp/content/000091039.pdf"},
 {id:"postal-museum",facilityId:"postal",name:"郵政博物館",category:"みる・きく",tags:"郵便局 郵便 郵政 切手 手紙 ポスト 博物館 おしごと",adultLabel:"300円",childLabel:"小中高校生150円",booking:{state:"unknown",method:"入館・各体験案内は公式確認"},note:"郵便の歴史や切手、郵便のしくみを学ぶ施設。通常の郵便局業務見学ではありません。10:00〜17:30／不定休。",source:"https://www.postalmuseum.jp/guide/open.html",extraUrl:"https://www.japanpost.jp/group/facility/museum/index07/"},
 {id:"poppo-hill",facilityId:"poppo",name:"ポッポの丘",category:"みる・きく",topics:["のりもの"],tags:"鉄道 電車 保存車両 はたらくくるま 屋外",min:0,ageLabel:"親子で見学可",adultLabel:"徒歩・自転車500円（中学生以上）",childLabel:"小学生以下無料（徒歩・自転車）",freeAge:"徒歩・自転車は小学生以下無料",booking:{state:"unknown",method:"個人見学の営業情報・イベントは公式確認"},note:"実物の保存鉄道車両を見学。車1台1,000円、バイク1台500円（乗員の入場料込み）。10:00〜16:00／原則火・水・木曜休園。",source:"https://www.popponooka.com/",extraUrl:"https://www.popponooka.com/f-q"},
 {"id":"taito-baby-book-asakusabashi","facilityId":"asakusabashi","name":"あかちゃんえほんタイム","category":"みる・きく","tags":"図書館 絵本 赤ちゃん 乳幼児 0歳 1歳 読み聞かせ わらべうた 手遊び","min":0,"max":1,"ageLabel":"台東区在住・開催日に生後6か月〜1歳6か月と保護者","dates":["2027-01-16"],"time":"11:00〜（約30分）","booking":{"state":"scheduled","type":"advance","openDate":"2026-12-25","method":"公式案内の二次元コードから電子申請。先着8組、定員で終了。","openTime":"09:30"},"note":"生年月日が2025年7月〜2026年7月の子ども。本人申込のみ、子ども1人につき1回限り。絵本1冊のプレゼント。","source":"https://www.city.taito.lg.jp/library/kodomo/event/event1/081015.html","extraUrl":"https://www.city.taito.lg.jp/library/kodomo/event/teiki_event/aet.files/r8akachanehonsuke.pdf","adultLabel":"無料","childLabel":"無料","familyFree":true,"freeAge":"参加費無料"},
 {"id":"taito-baby-book-nihonzutsumi","facilityId":"nihonzutsumi","name":"あかちゃんえほんタイム","category":"みる・きく","tags":"図書館 絵本 赤ちゃん 乳幼児 0歳 1歳 読み聞かせ わらべうた 手遊び","min":0,"max":1,"ageLabel":"台東区在住・開催日に生後6か月〜1歳6か月と保護者","dates":["2027-02-05"],"time":"午前中（約30分・時刻未発表）","booking":{"state":"scheduled","type":"advance","openDate":"2027-01-20","method":"電話または会場カウンター。年度予定表による日程、変更や定員は公式で再確認。"},"note":"子ども1人につき1回限り。絵本1冊のプレゼント。参加日時・申込条件の詳細は今後の募集告知を確認。","source":"https://www.city.taito.lg.jp/library/kodomo/event/teiki_event/aet.html","extraUrl":"https://www.city.taito.lg.jp/library/kodomo/event/teiki_event/aet.files/r8akachanehonsuke.pdf"},
 {"id":"taito-baby-book-taito","facilityId":"taitosupport","name":"あかちゃんえほんタイム","category":"みる・きく","tags":"図書館 絵本 赤ちゃん 乳幼児 0歳 1歳 読み聞かせ わらべうた 手遊び","min":0,"max":1,"ageLabel":"台東区在住・開催日に生後6か月〜1歳6か月と保護者","dates":["2027-02-15"],"time":"午前中（約30分・時刻未発表）","booking":{"state":"scheduled","type":"advance","openDate":"2027-01-20","method":"電話または会場カウンター。年度予定表による日程、変更や定員は公式で再確認。"},"note":"子ども1人につき1回限り。絵本1冊のプレゼント。参加日時・申込条件の詳細は今後の募集告知を確認。","source":"https://www.city.taito.lg.jp/library/kodomo/event/teiki_event/aet.html","extraUrl":"https://www.city.taito.lg.jp/library/kodomo/event/teiki_event/aet.files/r8akachanehonsuke.pdf"},
 {"id":"taito-baby-book-kotobuki","facilityId":"kotobuki","name":"あかちゃんえほんタイム","category":"みる・きく","tags":"図書館 絵本 赤ちゃん 乳幼児 0歳 1歳 読み聞かせ わらべうた 手遊び","min":0,"max":1,"ageLabel":"台東区在住・開催日に生後6か月〜1歳6か月と保護者","dates":["2027-03-03"],"time":"午前中（約30分・時刻未発表）","booking":{"state":"scheduled","type":"advance","openDate":"2027-02-22","method":"電話または会場カウンター。年度予定表による日程、変更や定員は公式で再確認。"},"note":"子ども1人につき1回限り。絵本1冊のプレゼント。参加日時・申込条件の詳細は今後の募集告知を確認。","source":"https://www.city.taito.lg.jp/library/kodomo/event/teiki_event/aet.html","extraUrl":"https://www.city.taito.lg.jp/library/kodomo/event/teiki_event/aet.files/r8akachanehonsuke.pdf"},
 {"id":"taito-baby-salon","facilityId":"taitocentral","name":"あかちゃん絵本サロン","category":"みる・きく","tags":"図書館 絵本 読み聞かせ 赤ちゃん 手遊び","min":1,"max":2,"ageLabel":"1〜2歳と保護者（付添2名まで）","dates":["2027-01-27"],"time":"10:00〜（約40分）","booking":{"state":"unknown","type":"advance","openDate":"2026-12-14","endDate":"2027-01-13","method":"電子申請、先着12組。定員到達で早期締切。"},"source":"https://www.city.taito.lg.jp/library/kodomo/event/event1/akachanehonsaron0127.html"},
 {"id":"taito-winter-film","facilityId":"taitocentral","venue":"生涯学習センター2階 ミレニアムホール","area":"台東区","name":"冬休み映画会「それいけ！アンパンマン チャポンのヒーロー！」","category":"みる・きく","tags":"図書館 映画 無料","ageLabel":"小学生以下の子どもと保護者","dates":["2026-12-27"],"time":"10:30〜11:45／14:00〜15:15","adultLabel":"無料","childLabel":"無料","familyFree":true,"booking":{"state":"closed","type":"advance","openDate":"2026-11-19","openTime":"09:00","method":"各回200名、先着。掲示物で満員・キャンセル待ちなしを確認。"},"status":"closed","note":"主催者掲示物で満員を確認。通常一覧・予約告知には表示しない。","source":"https://www.city.taito.lg.jp/library/kodomo/event/event12/201710131150.html"},
 {"id":"yuinomori-baby-reading","facilityId":"yuinomori","name":"0〜1歳のためのおはなし会","category":"みる・きく","tags":"図書館 赤ちゃん 乳幼児 絵本 読み聞かせ","min":0,"max":1,"ageLabel":"0〜1歳","dates":["2026-12-23","2027-01-27"],"time":"10:30〜12:00","booking":{"state":"unknown","method":"各回の参加方法は公式確認。"},"source":"https://www.library.city.arakawa.tokyo.jp//eventview?1=&p=lib002&s=2&type=lib"}
];
// Editorial only: official public institutions and major-company group's programmes
// get priority within the same confirmed affordability tier. Basic parent+child
// fees are reviewed individually, never inferred from a price label or unknown fee.
const editorialPriority={"compass-2027-01":{"organizerPriority":"public"},"denbus-museum":{"organizerPriority":"major-group","priorityFeeYen":300},"fire-dezome-2027":{"organizerPriority":"public"},"fire-museum":{"organizerPriority":"public"},"galax-cook-jan":{"organizerPriority":"public"},"galax-craft-dec":{"organizerPriority":"public"},"galax-exercise-jan":{"organizerPriority":"public"},"hikarigaoka-police-2027":{"organizerPriority":"public"},"kahaku-standing":{"organizerPriority":"public","priorityFeeYen":630},"kasai-aquarium":{"organizerPriority":"public","priorityFeeYen":950},"keikyu-museum":{"organizerPriority":"major-group"},"koto-bird-2027":{"organizerPriority":"public"},"police-museum":{"organizerPriority":"public"},"poppo-hill":{"priorityFeeYen":500},"postal-museum":{"priorityFeeYen":450},"railway-museum":{"organizerPriority":"major-group"},"subway-museum":{"organizerPriority":"major-group","priorityFeeYen":320},"taito-baby-book-asakusabashi":{"organizerPriority":"public"},"taito-baby-book-kotobuki":{"organizerPriority":"public"},"taito-baby-book-nihonzutsumi":{"organizerPriority":"public"},"taito-baby-book-taito":{"organizerPriority":"public"},"taito-baby-salon":{"organizerPriority":"public"},"taito-winter-film":{"organizerPriority":"public"},"tnm-kids":{"organizerPriority":"public"},"tobu-museum":{"organizerPriority":"major-group","priorityFeeYen":300},"ueno-park":{"organizerPriority":"public"},"ueno-zoo":{"organizerPriority":"public","priorityFeeYen":800},"water-blizzard-2027":{"organizerPriority":"public"},"water-museum":{"organizerPriority":"public"},"yuinomori-baby-reading":{"organizerPriority":"public"}};
const spots=records.map(r=>({prefecture:"東京都",...facilities[r.facilityId],checked:"2026-12-18",status:"active",...editorialPriority[r.id],...r}));
const LOW_COST_PRIORITY_YEN=1000;
const excludedEditorialKinds=new Set(["portrait-session","sales-solicitation","religious-activity","religion-unconfirmed","commercial-unconfirmed"]);
function meetsEditorialPolicy(s){
 return !excludedEditorialKinds.has(s.editorialKind);
}
function affordabilityPriority(s){
 if(s.familyFree===true)return 0;
 if(Number.isFinite(s.priorityFeeYen)&&s.priorityFeeYen>=0&&s.priorityFeeYen<=LOW_COST_PRIORITY_YEN)return 1;
 return 2;
}
function organizerPriority(s){return ["public","major-group"].includes(s.organizerPriority)?0:1;}
function compareEditorialPriority(a,b){
 return affordabilityPriority(a)-affordabilityPriority(b)||organizerPriority(a)-organizerPriority(b);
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
function daysSince(date,today){return (Date.parse(today+"T00:00:00Z")-Date.parse(date+"T00:00:00Z"))/86400000;}
function bookingStatus(spot,now=new Date()){
 const b=spot.booking||{}, today=tokyoDateKey(now);
 if(b.state==="closed"||(b.expiresOn&&b.expiresOn<today)||(b.endDate&&(b.endDate<today||(b.endDate===today&&b.endTime&&now.getTime()>=Date.parse(b.endDate+"T"+b.endTime+":00+09:00")))))return {kind:"closed",label:"受付終了"};
 if(b.state==="ticket")return {kind:"ticket",label:"当日整理券・先着"};
 if(b.type==="onsite-firstcome")return {kind:"firstcome",label:"当日先着・参加保証なし"};
 if(b.state==="none")return {kind:"none",label:"予約不要"};
 if(b.state==="lottery"||b.type==="onsite-lottery")return {kind:"lottery",label:"当日抽選・参加保証なし"};
 if(b.openDate&&(b.openDate>today||(b.openDate===today&&b.openTime&&now.getTime()<Date.parse(b.openDate+"T"+b.openTime+":00+09:00"))))return {kind:"scheduled",label:"予約開始前"};
 if(b.state==="open"&&b.confirmedAt&&Date.parse(b.confirmedAt)<=now.getTime()&&now.getTime()-Date.parse(b.confirmedAt)<=86400000)return {kind:"open",label:"受付確認済（空席は公式確認）"};
 if(b.openDate===today&&!b.openTime)return {kind:"unknown",label:"本日受付開始予定・時刻未確認"};
 return {kind:"unknown",label:b.type==="advance-lottery"?"事前抽選・受付状況は公式確認":b.openDate?"開始日経過・空き未確認":"予約・空き状況は公式確認"};
}
function isVisible(spot,now=new Date()){
 const today=tokyoDateKey(now);
 const age=daysSince(spot.checked,today);
 // An official URL's availability alone is not evidence that a programme is ongoing.
 if(!meetsEditorialPolicy(spot)||spot.status!=="active"||!Number.isFinite(age)||age<0||age>(spot.dates||spot.booking?.openDate?7:30))return false;
 if(spot.expiresOn&&spot.expiresOn<today)return false;
 if(spot.dates&&!spot.dates.some(d=>d>=today))return false;
 return bookingStatus(spot,now).kind!=="closed";
}
function matchesDate(spot,date){
 if(!date)return true;
 if(spot.expiresOn&&date>spot.expiresOn)return false;
 if(Array.isArray(spot.dates))return spot.dates.includes(date);
 return spot.alwaysOpen===true;
}
// Activity categories remain independent of overlapping interests.
function matchesCategory(spot,selection){return !selection||spot.category===selection||(spot.topics||[]).includes(selection);}
function matchesRegion(s,region){return !region||region==="all"||(s.prefecture||"東京都")===region;}
// Keep the physical venue distinct from the organizer, broad area and eligibility.
function venueLabel(s){
 const venue=(s.venue||s.facility||"未確認").trim();
 const location=(s.address||s.area||"").trim();
 return "会場："+venue+(location&&!venue.includes(location)?"（"+location+"）":"");
}
function searchSpots(items,{query="",category="",region="",age=null,indoor=false,stroller=false,diaper=false,ready=false,date="",now=new Date()}={}){
 const today=tokyoDateKey(now);
 const tokens=query.normalize("NFKC").toLowerCase().trim().split(/\s+/u).filter(Boolean);
 return items.filter(s=>isVisible(s,now)&&matchesRegion(s,region)&&(!date||date>=today)&&matchesDate(s,date)&&matchesCategory(s,category)&&(age===null||(Number.isInteger(s.min)&&age>=s.min&&(s.max===undefined||age<=s.max)))&&(!indoor||s.indoor===true)&&(!stroller||s.stroller===true)&&(!diaper||s.diaper===true)&&(!ready||["none","open"].includes(bookingStatus(s,now).kind))&&tokens.every(t=>t==="無料"?s.familyFree===true:t==="雨の日"?s.indoor===true:[s.name,s.area,s.prefecture,s.address,s.venue,s.facility,s.tags,s.category,...(s.topics||[])].join(" ").normalize("NFKC").toLowerCase().includes(t))).sort(compareEditorialPriority);
}
// Distinguish the date of earning a place from the event date.
function bookingType(s){
 const b=s.booking||{};
 return b.type||(b.state==="lottery"?"onsite-lottery":b.openDate||b.endDate?"advance":"");
}
function bookingActions(s){
 const b=s.booking||{},type=bookingType(s),actions=[];
 if(b.openDate)actions.push({kind:"open",date:b.openDate,start:b.openTime,label:type==="advance-lottery"?"抽選申込開始":"申込開始",note:b.openNote});
 if(b.endDate)actions.push({kind:"end",date:b.endDate,start:b.endTime,label:type==="advance-lottery"?"抽選申込締切":"申込締切",note:b.endNote});
 const slotLabel=type==="onsite-ticket"?"整理券配布":type==="onsite-lottery"?"当日抽選":type==="onsite-firstcome"?"当日先着":"当日受付";
 for(const slot of b.slots||[])actions.push({...slot,kind:"onsite",label:slotLabel+(slot.label?"（"+slot.label+"）":"")});
 return actions.sort((a,b)=>(a.date+(a.start||"99:99")).localeCompare(b.date+(b.start||"99:99")));
}
function actionUpcoming(action,now){
 const today=tokyoDateKey(now),time=action.kind==="onsite"?action.end:action.start;
 // If there's no end/cutoff time, do not infer that admission has ended.
 return action.date>today||(action.date===today&&(!time||now.getTime()<Date.parse(action.date+"T"+time+":00+09:00")));
}
function nextBookingAction(s,now=new Date()){
 const today=tokyoDateKey(now);
 return bookingActions(s).find(a=>actionUpcoming(a,now)&&!(a.kind==="onsite"&&a.date===today&&a.start&&!a.end&&now.getTime()>Date.parse(a.date+"T"+a.start+":00+09:00")));
}
function matchesBookingFilter(s,filter){
 const type=bookingType(s);
 return !filter||filter==="all"||
 (filter==="advance"&&["advance","advance-lottery"].includes(type))||
 (filter==="lottery"&&["advance-lottery","onsite-lottery"].includes(type))||
 (filter==="onsite"&&type.startsWith("onsite-"));
}
function bookingAnnouncements(items,now=new Date(),filter="all"){
 const key=s=>{const a=nextBookingAction(s,now);return a?a.date+(a.start||"99:99"):"9999-12-31";};
 return items.filter(s=>isVisible(s,now)&&bookingActions(s).length&&matchesBookingFilter(s,filter)&&
  (!bookingType(s).startsWith("onsite-")||bookingActions(s).some(a=>actionUpcoming(a,now))))
 .sort((a,b)=>key(a).localeCompare(key(b))||compareEditorialPriority(a,b)||a.id.localeCompare(b.id));
}
function formatBookingAction(a){
 return a.label+"："+jpDate(a.date)+(a.start?" "+a.start+(a.end?"〜"+a.end:a.kind==="onsite"?"〜":""):"（時刻未確認）")+(a.note?"／"+a.note:"");
}
function bookingDetails(s){
 const b=s.booking||{};
 return [...bookingActions(s).map(formatBookingAction),...(b.resultNotice?["抽選結果："+b.resultNotice]:[]),...(b.period?["対象期間："+b.period]:[])];
}
function jpDate(date){const [y,m,d]=date.split("-");return y+"年"+Number(m)+"月"+Number(d)+"日";}
function playHaptic(kind="select", device=typeof navigator==="undefined"?null:navigator, enabled=true){
 if(!enabled || !device || typeof device.vibrate!=="function")return false;
 const durations={select:10,deselect:6,confirm:16};
 if(!Object.prototype.hasOwnProperty.call(durations,kind))return false;
 try{return device.vibrate(durations[kind])===true;}catch{return false;}
}
// The experience notebook is a local family record, not a competitive ranking.
const notebookKinds=Object.freeze([{"name":"科学","color":"#B9D8FC","icon":"<path d=\"M9 3h6v2h-1v5l6 9a2 2 0 0 1-2 3H6a2 2 0 0 1-2-3l6-9V5H9z\"/><path d=\"M8 16h8l2 4H6z\" fill=\"var(--notebook-color)\"/>"},{"name":"自然","color":"#C9EBA7","icon":"<path d=\"M21 2C9 2 3 7 3 14c0 4 3 7 7 7 8 0 12-8 11-19Z\"/><path d=\"M4 21 16 9\" stroke=\"var(--notebook-color)\" stroke-width=\"2\" fill=\"none\"/>"},{"name":"音楽","color":"#F0D4FD","icon":"<path d=\"M9 5 21 2v15a4 4 0 1 1-2-3.5V7L11 9v10a4 4 0 1 1-2-3.5z\"/>"},{"name":"芸術","color":"#FFC9D6","icon":"<path d=\"M12 2C6 2 2 7 2 12s5 10 10 10c2 0 3-2 2-4-1-2 0-3 3-3h2c4 0 4-6 1-10-2-2-5-3-8-3Z\"/><g fill=\"var(--notebook-color)\"><circle cx=\"7\" cy=\"10\" r=\"1.5\"/><circle cx=\"11\" cy=\"6\" r=\"1.5\"/><circle cx=\"16\" cy=\"7\" r=\"1.5\"/></g>"},{"name":"仕事","color":"#FFDE99","icon":"<path fill-rule=\"evenodd\" d=\"M8 3h8v4h5v14H3V7h5zm2 2v2h4V5z\"/><path d=\"M3 13h18\" stroke=\"var(--notebook-color)\" stroke-width=\"2\"/><rect x=\"10\" y=\"12\" width=\"4\" height=\"3\" rx=\"1\" fill=\"var(--notebook-color)\"/>"},{"name":"食文化","color":"#FFD4AA","icon":"<path d=\"M2 11h20a10 10 0 0 1-9 9h-2a10 10 0 0 1-9-9ZM5 21h14v2H5z\"/><path d=\"M9 2c-2 2 2 3 0 5m5-5c-2 2 2 3 0 5\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" fill=\"none\"/>"},{"name":"歴史","color":"#DFD1FC","icon":"<path d=\"m2 8 10-6 10 6v2H2zm2 12h16v2H4zm1-9h3v8H5zm6 0h2v8h-2zm5 0h3v8h-3z\"/>"},{"name":"運動","color":"#C5F0DF","icon":"<path d=\"M14 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM9 9l5-1 5 4 3-1 1 3-5 2-3-3-2 4 5 4-2 3-7-5 1-5-4 2-5-2 1-3 4 1z\"/>"},{"name":"国際交流","color":"#FFEDA5","icon":"<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><ellipse cx=\"12\" cy=\"12\" rx=\"4.5\" ry=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M2 12h20M4 7h16M4 17h16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/>"}]);
function notebookStars(count){return count>=5?3:count>=3?2:count>=1?1:0;}
function cleanNotebookEntries(entries,today=tokyoDateKey()){
 if(!Array.isArray(entries))return [];
 const kinds=new Set(notebookKinds.map(k=>k.name)),seen=new Set();
 return entries.filter(e=>e&&typeof e.id==="string"&&e.id.length>0&&!seen.has(e.id)&&kinds.has(e.kind)&&
   typeof e.title==="string"&&e.title.length<=80&&typeof e.date==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e.date)&&
   !Number.isNaN(Date.parse(e.date+"T00:00:00Z"))&&new Date(e.date+"T00:00:00Z").toISOString().slice(0,10)===e.date&&e.date<=today&&seen.add(e.id))
 .map(e=>({id:e.id,kind:e.kind,title:e.title,date:e.date}));
}
function notebookSummary(entries){
 const clean=cleanNotebookEntries(entries);
 return notebookKinds.map(k=>{const count=clean.filter(e=>e.kind===k.name).length;return {...k,count,stars:notebookStars(count)};});
}

// Monochrome public-signage-inspired interface pictograms. Original SVGs,
// not reproductions of certified JIS symbols. All share a 24-unit square.
const infoIcons=Object.freeze({
 pin:'<path fill-rule="evenodd" d="M12 1.5a8.5 8.5 0 0 0-8.5 8.5c0 5 6 10.6 8.5 12.5 2.5-1.9 8.5-7.5 8.5-12.5A8.5 8.5 0 0 0 12 1.5Zm0 5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/>',
 adult:'<circle cx="12" cy="3.9" r="2.65"/><path d="M9.3 7.2h5.4c2.3 0 3.9 1.8 4.7 4.1l1.2 4a1.35 1.35 0 0 1-2.6.75l-1.8-4.3v9.6a1.6 1.6 0 0 1-3.2 0v-6h-2v6a1.6 1.6 0 0 1-3.2 0v-9.6l-1.8 4.3a1.35 1.35 0 0 1-2.6-.75l1.2-4c.8-2.3 2.4-4.1 4.7-4.1Z"/>',
 child:'<circle cx="12" cy="10.1" r="3"/><path d="M10.1 13.9h3.8c1.9 0 3.2 1.5 3.8 3.05l.7 2a1.15 1.15 0 0 1-2.2.67l-1.25-2.55v4.65a1.35 1.35 0 0 1-2.7 0v-2.65h-.5v2.65a1.35 1.35 0 0 1-2.7 0v-4.65L7.8 19.62a1.15 1.15 0 0 1-2.2-.67l.7-2c.6-1.55 1.9-3.05 3.8-3.05Z"/>',
 free:'<path fill-rule="evenodd" d="M2 2.5h10.1L22 12.4l-9.7 9.7L2 11.8V2.5Zm5.1 2.9a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z"/>',
 indoor:'<path fill-rule="evenodd" d="M1.5 10.8 12 2l10.5 8.8h-3v11.1h-15V10.8h-3ZM9 14v7.9h6V14H9Z"/>',
 outdoor:'<circle cx="18.5" cy="5.5" r="3.5"/><path d="M7.5 1.5 1.5 10h3L.5 16h5.7v4H1v2h22v-2H8.8v-4h5.7l-4-6h3L7.5 1.5Z"/>',
 indoorOutdoor:'<path fill-rule="evenodd" d="m.7 11 7.2-6 7.2 6h-2v10H2.7V11h-2Zm5.3 3v7h3.8v-7H6Z"/><path d="m18.5 3-4.5 7h2.2l-3 4.5h4.2V20h2.2v-5.5h4.1l-3-4.5H23l-4.5-7ZM1.5 20h21v2h-21z"/>',
 stroller:'<path d="M1.1 3h4l3.8 7.2h13.3v2.6c0 3.5-3.3 5.9-7 5.9h-1.5c-3.1 0-5.4-1.7-6.5-4.3L3.9 5.3H1.1z"/><path d="M12.2 1a10 10 0 0 1 10 7.5h-10Z"/><circle cx="10.1" cy="21.1" r="1.9"/><circle cx="18.6" cy="21.1" r="1.9"/>',
 diaper:'<circle cx="14.7" cy="3.6" r="2.45"/><path d="M16.7 6c1 .2 1.7 1 2.4 1.8l3.1 4.1c.8 1 .9 2.2.6 3.6l-1.6 7.1h-3.1l.4-10.1-2.1-1.7c-.4 1.1-1 1.6-2.1 1.9l-4.1 1.3-.9-2.3 4.2-1.7V8.6c0-1.3.9-2.9 3.2-2.6Z"/><circle cx="3.55" cy="15.3" r="2.05"/><path d="m6.3 13.2 2.2.4-.4 2.7h1.5l-.3-1.8 3.6-1.5 1 2.1-1.5.8.7 1c.8 1.2-.1 2.2-1.4 2.2H6.1a1 1 0 0 1-1-1.3l1.2-4.6Z"/><path d="M1 19.8h13.3V22H1z"/>',
 calendar:'<path fill-rule="evenodd" d="M4 3h2V1h2v2h8V1h2v2h2a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 6v11h16V9H4Z"/><path d="M6 11h3v3H6zm5 0h3v3h-3zm5 0h2v3h-2zM6 16h3v2H6zm5 0h3v2h-3z"/>',
 ticket:'<path fill-rule="evenodd" d="M2 5h20v4a3 3 0 0 0 0 6v4H2v-4a3 3 0 0 0 0-6V5Zm14 2v2h2V7h-2Zm0 4v2h2v-2h-2Zm0 4v2h2v-2h-2Z"/>'
});
function indoorIcon(indoor){return indoor===true?"indoor":indoor===false?"outdoor":"indoorOutdoor";}
// One closed silhouette; only Bézier points along the trunk change.
// The body, head and front-leg connection never move, eliminating seams.
function elephantOutline(bend=0){
 const b=Math.max(-1,Math.min(1,bend)), n=(base,delta=0)=>String(Math.round((base+delta*b)*100)/100);
 return "M21 87V49C21 23 40 9 63 9C83 9 98 24 98 48"+
   "C98 57 "+n(98,2)+" "+n(66,-2)+" "+n(103,3)+" "+n(69,-5)+
   "C"+n(106,4)+" "+n(71,-7)+" "+n(109,4)+" "+n(66,-10)+" "+n(110,4)+" "+n(63,-12)+
   "C"+n(112,4)+" "+n(58,-12)+" "+n(117,4)+" "+n(60,-12)+" "+n(118,4)+" "+n(64,-12)+
   "C"+n(120,4)+" "+n(69,-10)+" "+n(113,4)+" "+n(78,-8)+" "+n(108,3)+" "+n(82,-7)+
   "C"+n(99,2)+" "+n(88,-5)+" 89 "+n(82,-2)+" 85 "+n(73,-1)+
   "Q82 68 81 65V87H66V67H43V87Z";
}
// Smooth interpolation of poses without depending on CSS SVG path morph support.
function elephantBend(progress,poses){
 const p=Math.max(0,Math.min(1,progress));
 for(let i=1;i<poses.length;i++){
  const [end,to]=poses[i], [start,from]=poses[i-1];
  if(p<=end){
   const t=(p-start)/(end-start), eased=t*t*(3-2*t);
   return from+(to-from)*eased;
  }
 }
 return poses[poses.length-1][1];
}
if(typeof module!=="undefined") module.exports={venueLabel,meetsEditorialPolicy,affordabilityPriority,organizerPriority,compareEditorialPriority,searchSpots,spots,facilities,records,playHaptic,tokyoDateKey,dateChoices,matchesDate,isVisible,bookingStatus,bookingAnnouncements,bookingType,bookingActions,nextBookingAction,bookingDetails,matchesBookingFilter,jpDate,infoIcons,indoorIcon,matchesCategory,elephantOutline,elephantBend,matchesRegion,notebookKinds,notebookStars,cleanNotebookEntries,notebookSummary};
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
 const regionSelect=$("location-select");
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
 // Update just the single outline, never rotate one piece over another.
 const elephant=categoryIcons.get("どうぶつ")?.querySelector(".elephant-outline");
 const elephantMotion=matchMedia("(prefers-reduced-motion: reduce)");
 let elephantFrame=0,elephantOnscreen=true,elephantIdleStart=0,elephantTapStart=null,elephantTapFrom=0,elephantCurrent=0;
 const idlePoses=[[0,0],[.30,0],[.48,.55],[.65,-.45],[.82,.22],[1,0]];
 function drawElephant(bend){
  if(Math.abs(elephantCurrent-bend)<.001)return;
  elephantCurrent=bend;elephant?.setAttribute("d",elephantOutline(bend));
 }
 function elephantTick(now){
  elephantFrame=0;
  if(!elephant||elephantMotion.matches||document.hidden||!elephantOnscreen)return;
  if(elephantTapStart!==null){
   const elapsed=now-elephantTapStart;
   if(elapsed>=720){elephantTapStart=null;elephantIdleStart=now;drawElephant(0);}
   else drawElephant(elephantBend(elapsed/720,[[0,elephantTapFrom],[.28,1],[.64,-.8],[1,0]]));
  }else drawElephant(elephantBend(((now-elephantIdleStart)%5200)/5200,idlePoses));
  elephantFrame=requestAnimationFrame(elephantTick);
 }
 function syncElephant(){
  if(!elephant)return;
  if(elephantMotion.matches||document.hidden||!elephantOnscreen){
   if(elephantFrame)cancelAnimationFrame(elephantFrame);
   elephantFrame=0;elephantTapStart=null;drawElephant(0);
  }else if(!elephantFrame){
   elephantIdleStart=performance.now();elephantFrame=requestAnimationFrame(elephantTick);
  }
 }
 function tapElephant(){
  if(elephantMotion.matches||!elephant||document.hidden)return;
  elephantTapFrom=elephantCurrent;elephantTapStart=performance.now();syncElephant();
 }
 if(elephant){
  elephant.setAttribute("d",elephantOutline());
  if(elephantMotion.addEventListener)elephantMotion.addEventListener("change",syncElephant);
  else if(elephantMotion.addListener)elephantMotion.addListener(syncElephant);
  document.addEventListener("visibilitychange",syncElephant);
  if(typeof IntersectionObserver==="function"){
   elephantOnscreen=false;
   const observer=new IntersectionObserver(entries=>{
    elephantOnscreen=entries.some(entry=>entry.isIntersecting);syncElephant();
   });
   observer.observe(elephant.closest("button"));
  }
  syncElephant();
 }
 function categoryPill(name){
  const pill=document.createElement("span");pill.className="pill";pill.dataset.category=name;
  const source=categoryIcons.get(name);
  if(source){
   const icon=source.cloneNode(true);
   const outline=icon.querySelector(".elephant-outline");if(outline)outline.setAttribute("d",elephantOutline());
   icon.querySelectorAll("[class]").forEach(el=>el.removeAttribute("class"));
   icon.setAttribute("class","pill-icon");
   icon.setAttribute("aria-hidden","true");icon.setAttribute("focusable","false");
   const iconWrap=document.createElement("span");iconWrap.className="pill-icon-wrap";iconWrap.append(icon);pill.append(iconWrap);
  }
  const label=document.createElement("span");label.textContent=name;pill.append(label);return pill;
 }
 
 // Original monochrome pictograms; the accompanying text carries the meaning.
 function cardDetail(icon,value,extraClass=""){
  const line=document.createElement("p");line.className="card-detail"+(extraClass?" "+extraClass:"");
  const glyph=document.createElement("span");glyph.className="card-detail-icon";glyph.setAttribute("aria-hidden","true");
  glyph.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet" focusable="false" fill="currentColor">'+infoIcons[icon]+'</svg>';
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
 function eventDates(s,now){
  const future=(s.dates||[]).filter(d=>d>=tokyoDateKey(now));
  return future.length?future.map(jpDate).join("・")+(s.time?" "+s.time:""):(s.booking?.period||"営業日・開催日は公式確認");
 }
 function makeCard(s,now,bookingOnly=false){
  const article=document.createElement("article");article.className="card experience-card";if(!bookingOnly)article.id="spot-"+s.id;else article.classList.add("booking-card");
  const tagRow=document.createElement("div");tagRow.className="card-category-tags";
  tagRow.append(categoryPill(s.category),...(s.topics||[]).map(categoryPill));article.append(tagRow);
  const heading=document.createElement("h3");heading.textContent=s.name;article.append(heading);
  article.append(cardDetail("pin",venueLabel(s),"facility-name"));
  article.append(bookingLine(s,now));
  const details=bookingDetails(s);
  if(details.length){const schedule=document.createElement("div");schedule.className="booking-schedule";details.forEach(value=>schedule.append(cardDetail("ticket",value,"booking-start")));article.append(schedule);}
  article.append(line("対象："+(s.ageLabel||"年齢未確認")));
  article.append(cardDetail("calendar",(s.dates?"開催：":"日程：")+eventDates(s,now)));
  if(s.booking?.method)article.append(line(s.booking.method));
  article.append(cardDetail("adult","大人 "+(s.adultLabel||"未確認")),cardDetail("child","子ども "+(s.childLabel||"未確認")));
  if(!bookingOnly){
   article.append(
    cardDetail("free","無料条件："+(s.freeAge||"未確認")),
    cardDetail(indoorIcon(s.indoor),s.indoor===true?"屋内":s.indoor===false?"屋外":"屋内外：未確認"),
    cardDetail("stroller","ベビーカー："+(s.strollerNote||(s.stroller===true?"可":s.stroller===false?"不可":"未確認"))),
    cardDetail("diaper","オムツ交換台："+(s.diaperNote||(s.diaper===true?"あり":s.diaper===false?"なし":"未確認"))));
  }
  if(s.note)article.append(line(s.note));
  article.append(line("公式情報確認："+jpDate(s.checked),"experience-checked"),sourceLink(s.source,"公式情報・予約を確認"));
  if(s.extraUrl)article.append(sourceLink(s.extraUrl,"関連公式案内"));
  if(!bookingOnly&&s.accessUrl)article.append(sourceLink(s.accessUrl,"施設・子連れ設備案内"));
  return article;
 }
 let bookingFilter="all";
 const bookingFilters=[...document.querySelectorAll("[data-booking-filter]")];
 bookingFilters.forEach(b=>b.addEventListener("click",()=>{bookingFilter=b.dataset.bookingFilter;haptic("select");render();}));
 function render(){
  const now=new Date(),age=$("age").value===""?null:Number($("age").value);
  const filtered=searchSpots(spots,{query:$("query").value,category,region:regionSelect.value,age,date:selectedDate,indoor:$("indoor").checked,stroller:$("stroller").checked,diaper:$("diaper").checked,ready:$("ready").checked,now});
  updateDateSelection();updateConditionSummary();
  document.querySelector(".location-name").textContent=regionSelect.selectedOptions[0].textContent;
  categoryButtons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.category===category)));
  $("status").textContent=filtered.length+"件"+(filtered.length?"":"：条件を変えるか、公式情報を確認してね。");
  $("cards").replaceChildren(...filtered.map(s=>makeCard(s,now)));
  bookingFilters.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.bookingFilter===bookingFilter)));
  const announcements=bookingAnnouncements(spots.filter(s=>matchesRegion(s,regionSelect.value)),now,bookingFilter);
  $("booking-status").textContent=announcements.length+"件";
  $("booking-cards").replaceChildren(...announcements.map(s=>makeCard(s,now,true)));
  if(!announcements.length)$("booking-cards").append(line("現在、確認期限内の該当する予約・整理券情報はありません。"));
 }
 // The feed is only offered if deployed (older PR preview workflows omit it).
 fetch("feed.xml",{method:"HEAD"}).then(r=>{if(r.ok&&/xml/i.test(r.headers.get("content-type")||""))$("rss-link").hidden=false;}).catch(()=>{});
 // Static special programmes have a separately verified date; don't keep showing stale entries.
 const specialAge=daysSince("2026-12-16",tokyoDateKey());
 if(specialAge<0||specialAge>30){
  document.querySelectorAll(".special-card").forEach(el=>el.hidden=true);
  document.querySelectorAll(".special-list").forEach(el=>el.prepend(line("確認期限を過ぎたため掲載を保留しています。")));
 }
 // Manual records stay in this browser. No child's personal information or account required.
 const notebookKey="kodomotto:experience-notebook:v1";
 let notebookEntries=[],notebookKind="",notebookStorageOk=true;
 try{notebookEntries=cleanNotebookEntries(JSON.parse(localStorage.getItem(notebookKey)||"[]"));}catch{notebookStorageOk=false;}
 const notebookGrid=$("notebook-grid"),notebookForm=$("notebook-form"),notebookDate=$("notebook-date"),notebookTitle=$("notebook-title");
 const notebookToday=tokyoDateKey();
 notebookDate.max=notebookToday;notebookDate.value=notebookToday;
 const notebookMessage=$("notebook-message");
 function saveNotebook(){
  try{localStorage.setItem(notebookKey,JSON.stringify(notebookEntries));}
  catch{notebookStorageOk=false;}
  $("notebook-storage").hidden=notebookStorageOk;
 }
 function drawNotebook(){
  const summary=notebookSummary(notebookEntries);
  $("notebook-total").textContent=notebookEntries.length+"回";
  $("notebook-discovered").textContent=summary.filter(k=>k.count>0).length+" / "+summary.length+"分野";
  notebookGrid.replaceChildren(...summary.map(k=>{
   const b=document.createElement("button");b.type="button";b.className="notebook-tile";b.style.setProperty("--notebook-color",k.color);
   b.dataset.visited=String(k.count>0);b.setAttribute("aria-pressed",String(notebookKind===k.name));b.setAttribute("aria-controls","notebook-form");
   b.setAttribute("aria-label",k.name+"、"+k.count+"回、星"+k.stars+"個。記録する");
   const glyph=document.createElement("span");glyph.className="notebook-icon";glyph.setAttribute("aria-hidden","true");glyph.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor">'+k.icon+'</svg>';
   const label=document.createElement("strong");label.textContent=k.name;
   const stars=document.createElement("span");stars.className="notebook-stars";stars.setAttribute("aria-hidden","true");stars.textContent="★".repeat(k.stars)+"☆".repeat(3-k.stars);
   const count=document.createElement("small");count.textContent=k.count+"回";
   b.append(glyph,label,stars,count);
   b.addEventListener("click",()=>{
    notebookKind=k.name;haptic("select");$("notebook-kind").textContent=k.name+"の体験を記録";
    notebookForm.hidden=false;notebookMessage.textContent="";
    drawNotebook();notebookTitle.focus({preventScroll:true});notebookForm.scrollIntoView({block:"nearest",behavior:"auto"});
   });
   return b;
  }));
  const history=$("notebook-history-items");history.replaceChildren();
  const recent=[...notebookEntries].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,100);
  $("notebook-history").hidden=recent.length===0;
  for(const item of recent){
   const row=document.createElement("li"),text=document.createElement("span");
   text.textContent=jpDate(item.date)+"　"+item.kind+(item.title?"・"+item.title:"");
   const remove=document.createElement("button");remove.type="button";remove.className="notebook-remove";remove.textContent="削除";remove.setAttribute("aria-label",text.textContent+"を削除");
   remove.addEventListener("click",()=>{
    if(!window.confirm("この体験記録を削除しますか？"))return;
    notebookEntries=notebookEntries.filter(e=>e.id!==item.id);saveNotebook();drawNotebook();notebookMessage.textContent="記録を削除しました。";
   });
   row.append(text,remove);history.append(row);
  }
  $("notebook-storage").hidden=notebookStorageOk;
 }
 notebookForm.addEventListener("submit",e=>{
  e.preventDefault();
  const entry={id:typeof crypto!=="undefined"&&typeof crypto.randomUUID==="function"?crypto.randomUUID():Date.now()+"-"+Math.random().toString(36).slice(2),kind:notebookKind,title:notebookTitle.value.trim(),date:notebookDate.value};
  if(cleanNotebookEntries([entry]).length!==1){notebookMessage.textContent="体験した日と分野を確認してください。";return;}
  notebookEntries.push(entry);saveNotebook();notebookMessage.textContent=notebookKind+"の体験を記録しました。";notebookTitle.value="";notebookKind="";notebookForm.hidden=true;drawNotebook();
 });
 $("notebook-cancel").addEventListener("click",()=>{notebookForm.hidden=true;notebookKind="";drawNotebook();});
 drawNotebook();

 const jump=()=>{render();$("results").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});};
 $("search").addEventListener("submit",e=>{e.preventDefault();haptic("confirm");jump();});
 regionSelect.addEventListener("change",render);
 // Replay a short, stronger icon gesture on every activation, including deselection.
 const tapMotionTimers=new WeakMap();
 function reactToCategoryTap(button){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  if(button.dataset.category==="どうぶつ")tapElephant();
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
