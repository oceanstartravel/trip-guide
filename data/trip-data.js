/* 本檔案只放當團資料；更換團別時優先修改此檔，不需改共用 CSS/JS。 */
window.TRIP_DATA = {
  agency: "春暉旅行社",
  title: "2027 春節蘇梅島輕奢五日",
  subtitle: "2027/02/06（大年初一）出發｜Nora Buri Resort & Spa",
  timezone: "+08:00",
  meeting: {
    datetime: "2027-02-06T09:15:00+08:00",
    dateText: "2027/02/06（六）早上 09:15",
    place: "桃園國際機場第一航廈 1 樓「泰獅航空 1 號報到櫃檯」旁，認明春暉旅行社旗幟",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=桃園國際機場第一航廈",
    leaderName: "蕭智元",
    leaderPhone: "0932-044-057",
    leaderPhoneIntl: "+886932044057"
  },
  flights: [
    { label: "去程｜2027/02/06（六・大年初一）", detail: "泰獅航空 SL7303｜桃園 ➔ 素叻他尼<br>12:15 起飛 / 15:45 抵達（泰國時間，慢台灣 1 小時）" },
    { label: "回程｜2027/02/10（三・大年初五）", detail: "泰獅航空 SL7304｜素叻他尼 ➔ 桃園<br>17:00 起飛 / 22:10 抵達" }
  ],
  currency: {
    country: "泰國",
    name: "泰銖",
    code: "THB",
    symbol: "฿",
    rateToTwd: 0.95,
    rateDate: "原始資料設定值；出團前請再次確認",
    quickAmounts: [50, 100, 500, 1000]
  },
  emergency: [
    { label: "領隊", value: "蕭智元｜0932-044-057", phone: "+886932044057" },
    { label: "台灣旅客緊急聯絡", value: "請以旅行社出團前確認資訊補入" },
    { label: "當地緊急電話", value: "請依目的地與出團前官方資訊確認後補入" }
  ],
  checklist: [
    { title: "重要證件", items: [
      { id: "passport", text: "護照（確認效期及本人資料）" },
      { id: "ticket", text: "電子機票／行程資料" },
      { id: "insurance", text: "旅遊平安險資料" },
      { id: "cash", text: "少量泰銖及信用卡" }
    ]},
    { title: "隨身用品", items: [
      { id: "phone", text: "手機及充電器" },
      { id: "powerbank", text: "行動電源（依航空規定隨身攜帶，不可託運）" },
      { id: "medicine", text: "個人常備藥品、暈船藥" },
      { id: "hat", text: "遮陽帽、太陽眼鏡、防曬用品" }
    ]},
    { title: "衣物與其他", items: [
      { id: "summer", text: "夏季衣物、泳衣及替換衣物" },
      { id: "jacket", text: "薄外套（機上及冷氣車使用）" },
      { id: "shoes", text: "好走的鞋及拖鞋" },
      { id: "adapter", text: "充電轉接頭（視個人需求）" }
    ]}
  ],
  itinerary: {
    1: {
      title: "Day 1｜桃園機場 ➔ 素叻他尼 ➔ 三潮市集",
      weather: "原始行程資料：晴朗微風 26°C～31°C（非即時預報）",
      meeting: "09:15 桃園第一航廈泰獅航空 1 號櫃檯集合（SL7303 12:15 起飛）",
      highlights: [
        "搭乘專機前往泰南素叻他尼，當地接送採合車合船方式。",
        "素叻他尼 San Chao Market 三潮市集：品嚐泰南在地小吃。"
      ],
      meals: "早：敬請自理｜午：機上小點｜晚：河畔泰南風味餐",
      hotel: "住宿：鑽石酒店或同級",
      note: "脫隊請務必提前告知；入境規定請以出發前官方公告為準。",
      dress: "輕便透氣夏裝，另備薄外套（機上與冷氣車保暖）。"
    },
    2: {
      title: "Day 2｜素叻府 ➔ 蘇梅島環島 ➔ 查汶市區＆中央百貨",
      weather: "原始行程資料：陽光普照 27°C～32°C（非即時預報）",
      meeting: "依領隊公告時間於大廳集合，搭大型渡輪（約 80 分鐘）登島。",
      highlights: [
        "環島景點：那蒙瀑布、富貴金色大佛（菩亞寺）、祖父岩＆祖母岩。",
        "夜遊查汶市區及 Centralfestival 中央百貨。"
      ],
      meals: "早：飯店內用｜午：海濱泰式風味餐廳｜晚：蘇梅海景海鮮風味餐",
      hotel: "住宿：Nora Buri Resort & Spa（Deluxe Hillside）或同級",
      note: "那蒙瀑布及祖父岩、祖母岩周邊岩石較滑，請注意腳下安全。",
      dress: "T 恤、防曬用品、遮陽帽；參觀寺廟請穿過膝長褲／長裙與有袖上衣。"
    },
    3: {
      title: "Day 3｜蘇梅島經典跳島體驗二選一",
      weather: "原始行程資料：晴朗適宜出海 27°C～32°C（非即時預報）",
      meeting: "依船班公告準時於飯店大廳門口集合。",
      highlights: [
        "A. 龜島海洋國家公園：歐塔島（龜島）、南緣島（海鷗島）、芒果灣、三月彎浮潛。",
        "B. 安通國家公園：浮潛、獨木舟、藍色山中湖、臥牛島登高攻頂。"
      ],
      meals: "早：飯店內用｜午：離島簡餐｜晚：Nora Buri 飯店自助晚餐",
      hotel: "住宿：Nora Buri Resort & Spa（Deluxe Hillside）或同級",
      note: "請依領隊確認的 A／B 組別行動；出海前備妥暈船藥及防曬用品。",
      dress: "泳衣、換洗衣物、防曬用品；建議準備防滑涉水鞋。"
    },
    4: {
      title: "Day 4｜睡到自然醒｜專屬微醺時光",
      weather: "原始行程資料：溫暖晴朗 26°C～31°C（非即時預報）",
      meeting: "全日自由活動；如有自費活動，依領隊通知的集合時間與地點。",
      highlights: [
        "享用 Nora Buri 早餐，漫步沙灘、使用泳池或健身房。",
        "自由安排度假時光；自費活動及交通請事先向領隊確認。"
      ],
      meals: "依原團餐食安排及領隊通知",
      hotel: "住宿：Nora Buri Resort & Spa（Deluxe Hillside）或同級",
      note: "自由活動期間請留意自身安全，離開飯店或行程範圍請告知領隊。",
      dress: "輕便度假服裝，記得防曬並攜帶手機及領隊聯絡資訊。"
    },
    5: {
      title: "Day 5｜蘇梅島 ➔ 素叻府 ➔ 桃園機場",
      weather: "原始行程資料：晴朗舒適 26°C～30°C（非即時預報）",
      meeting: "依退房與接駁時間集合（SL7304 17:00 起飛）。",
      highlights: [
        "依安排搭船返回素叻府。",
        "依領隊通知前往機場辦理返台登機手續。"
      ],
      meals: "依原團餐食安排及領隊通知",
      hotel: "溫暖的家",
      note: "請確認護照、隨身物品及託運行李，並依領隊通知集合。",
      dress: "舒適衣物；建議準備薄外套。"
    }
  },
  phrases: [
    { zh:"不好意思，請問洗手間在哪裡？", en:"Excuse me, where is the restroom?", th:"ขอโทษครับ ห้องน้ำอยู่ที่ไหนครับ", audioEn:"../../audio/phrases/Excuse%20me%2C%20where%20is%20the%20restroom_.mp3", audioTh:"../../audio/phrases/%E0%B8%82%E0%B8%AD%E0%B9%82%E0%B8%97%E0%B8%A9%E0%B8%84%E0%B8%A3%E0%B8%B1%E0%B8%9A%20%E0%B8%AB%E0%B9%89%E0%B8%AD%E0%B8%87%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%AD%E0%B8%A2%E0%B8%B9%E0%B9%88%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B9%84%E0%B8%AB%E0%B8%99%E0%B8%84%E0%B8%A3%E0%B8%B1%E0%B8%9A.mp3" },
    { zh:"這個多少錢？可以便宜一點嗎？", en:"How much is this? Can you give me a discount?", th:"อันนี้ราคาเท่าไหร่ครับ ลดหน่อยได้ไหมครับ", audioEn:"../../audio/phrases/How%20much%20is%20this_%20Can%20you%20give%20me%20a%20discount_.mp3", audioTh:"../../audio/phrases/%E0%B8%AD%E0%B8%B1%E0%B8%99%E0%B8%99%E0%B8%B5%E0%B9%89%E0%B8%A3%E0%B8%B2%E0%B8%84%E0%B8%B2%E0%B9%80%E0%B8%97%E0%B9%88%E0%B8%B2%E0%B9%84%E0%B8%AB%E0%B8%A3%E0%B9%88%E0%B8%84%E0%B8%A3%E0%B8%B1%E0%B8%9A%20%E0%B8%A5%E0%B8%94%E0%B8%AB%E0%B8%99%E0%B9%88%E0%B8%AD%E0%B8%A2%E0%B9%84%E0%B8%94%E0%B9%89%E0%B9%84%E0%B8%AB%E0%B8%A1%E0%B8%84%E0%B8%A3%E0%B8%B1%E0%B8%9A.mp3" },
    { zh:"不要辣（不加辣椒）。", en:"No chili, please.", th:"ไม่ใส่พริกครับ", audioEn:"../../audio/phrases/No%20chili%2C%20please.mp3", audioTh:"../../audio/phrases/%E0%B9%84%E0%B8%A1%E0%B9%88%E0%B9%83%E0%B8%AA%E0%B9%88%E0%B8%9E%E0%B8%A3%E0%B8%B4%E0%B8%81%E0%B8%84%E0%B8%A3%E0%B8%B1%E0%B8%9A.mp3" },
    { zh:"謝謝，這趟旅程非常棒！", en:"Thank you. This trip has been wonderful!", th:"ขอบคุณครับ ทริปนี้สนุกมากครับ", audioEn:"../../audio/phrases/Thank%20you.%20This%20trip%20has%20been%20wonderful!.mp3", audioTh:"../../audio/phrases/%E0%B8%82%E0%B8%AD%E0%B8%9A%E0%B8%84%E0%B8%B8%E0%B8%93%E0%B8%84%E0%B8%A3%E0%B8%B1%E0%B8%9A%20%E0%B8%97%E0%B8%A3%E0%B8%B4%E0%B8%9B%E0%B8%99%E0%B8%B5%E0%B9%89%E0%B8%AA%E0%B8%99%E0%B8%B8%E0%B8%81%E0%B8%A1%E0%B8%B2%E0%B8%81%E0%B8%84%E0%B8%A3%E0%B8%B1%E0%B8%9A.mp3" }
  ],
  quiz: [
    { q: "泰國入境對電子煙／加熱煙的規定為何？", options: ["隨身攜帶 1 支即可", "放託運行李就沒事", "禁止攜帶，請勿攜入"], answer: 2, explain: "請勿攜帶電子煙或加熱煙入境，相關規定及罰則以官方公告為準。" },
    { q: "行動電源應該放在哪裡？", options: ["放進大行李箱託運", "依航空規定隨身手提", "交給船家保管"], answer: 1, explain: "行動電源及備用鋰電池須依航空公司規定攜帶，通常不得託運。" },
    { q: "參觀富貴金色大佛時，穿著要注意什麼？", options: ["泳衣加海灘褲", "過膝長褲／長裙與有袖上衣", "露背背心與短褲"], answer: 1, explain: "參訪寺廟請穿著端莊，避免過短或無袖衣物。" },
    { q: "搭快艇出海跳島前，暈船藥建議何時服用？", options: ["依藥品說明及個人狀況提前服用", "回飯店再吃", "跳島結束後吃"], answer: 0, explain: "請依藥品標示及醫師／藥師建議服用，不同藥品時間可能不同。" },
    { q: "2027/02/06 去程集合時間與地點是？", options: ["06:00 松山機場", "09:15 桃園第一航廈泰獅航空 1 號櫃檯旁", "14:00 桃園第二航廈"], answer: 1, explain: "集合時間為 2027/02/06 早上 09:15，桃園第一航廈泰獅航空 1 號櫃檯旁。" }
  ]
};

// 完整搬移闆娘原始 HTML 中的清單、每日行程、常用句與測驗資料。
window.TRIP_DATA.title = "《2027春節限定包機．極境蘇梅島輕奢 5 日》";
window.TRIP_DATA.subtitle = "Nora Buri Resort & Spa (Deluxe Hillside 64㎡ 約20坪)";
window.TRIP_DATA.checklist = [
  {title:"🌊 下水裝備（出海跳島必備）",items:[
    {id:"swimsuit",text:"泳衣／泳褲（建議先內穿方便浮潛）"},
    {id:"rashguard",text:"長袖水母衣（防曬又防珊瑚刮傷）"},
    {id:"watershoes",text:"止滑涉水鞋（瀑布、礁石與沙灘防滑）"},
    {id:"drybag",text:"防水袋 ＋ 手機防水袋（含掛繩）"}
  ]},
  {title:"👕 陸地穿搭（度假與寺廟規範）",items:[
    {id:"summerwear",text:"輕便透氣夏裝（4～5套）"},
    {id:"sunjacket",text:"薄防曬外套（遮陽與飛機/遊覽車冷氣用）"},
    {id:"templewear",text:"過膝長褲／長裙 ＋ 有袖上衣（參觀富貴大佛必備）"},
    {id:"flipflops",text:"好穿脫夾腳拖或涼鞋"}
  ]},
  {title:"💊 隨身救命包（請放隨身行李）",items:[
    {id:"seasick",text:"暈船藥（搭快艇前30分鐘服用）"},
    {id:"stomachmed",text:"個人腸胃藥、止痛藥與慢性病藥"},
    {id:"powerbank",text:"行動電源（務必放隨身手提，嚴禁託運）"},
    {id:"cable",text:"手機充電線（泰國插座與台灣相同，免轉接頭）"}
  ]}
];
window.TRIP_DATA.itinerary = {
  1:{
    title:"Day 1｜桃園機場 ➔ 素叻他尼 ➔ 三潮市集",
    weather:"☀️ 晴朗微風 26°C ~ 31°C",
    meeting:"⏰ 09:15 桃園第一航廈 泰獅航空1號櫃檯集合（SL7303 12:15 起飛）",
    highlights:[
      "藍天大海│愜意悠閒的慢活 (Surat Thani)：搭乘專機直飛泰南素叻他尼，當地接送採合車合船方式。",
      "素叻他尼 San Chao Market 三潮市集：米其林指南推薦的泰南在地小吃（泰式炒河粉、烤魚丸、炸脆蘑菇等），物價親民。"
    ],
    meals:"早：敬請自理 ｜ 午：機上小點 ｜ 晚：河畔泰南風味餐",
    hotel:"🏨 住宿：鑽石酒店或同級",
    note:"⚠️ 脫隊請務必提前告知；泰國禁止攜帶電子煙入境（最高罰 50 萬泰銖或 10 年有期徒刑）。",
    dress:"👕 穿著指南：輕便透氣夏裝 ＋ 薄外套（機上與冷氣車保暖）。"
  },
  2:{
    title:"Day 2｜素叻府 ➔ 蘇梅島環島 ➔ 查汶市區＆中央百貨",
    weather:"☀️ 陽光普照 27°C ~ 32°C",
    meeting:"⏰ 依領隊公告時間於大廳集合，搭大型渡輪（約 80 分鐘）登島",
    highlights:[
      "與自然合一的環島之旅：那蒙瀑布（高約 30 公尺）、富貴金色大佛（菩亞寺，高 40 公尺）、祖父岩＆祖母岩。",
      "夜遊查汶市區 ＋ Centralfestival 中央百貨：逛街採買、海灘音樂與南洋夜生活。"
    ],
    meals:"早：飯店內用 ｜ 午：海濱泰式風味餐廳 ｜ 晚：蘇梅海景海鮮風味餐",
    hotel:"🏨 住宿：Nora Buri Resort & Spa (Deluxe Hillside) 或同級",
    note:"⚠️ 那蒙瀑布與祖父/祖母岩岩石較滑，請注意腳下安全。",
    dress:"👖 穿著指南：T-恤、防曬油、遮陽帽、拖鞋；參觀富貴大佛請著過膝長褲/長裙與有袖上衣。"
  },
  3:{
    title:"Day 3｜蘇梅島經典跳島體驗二選一",
    weather:"☀️ 晴朗適宜出海 27°C ~ 32°C",
    meeting:"⏰ 依船班公告準時於飯店大廳門口集合",
    highlights:[
      "A. 龜島海洋國家公園：歐塔島（龜島）、南緣島（海鷗島）、芒果灣、三月彎浮潛。",
      "B. 安通國家公園：浮潛、獨木舟、藍色山中湖、臥牛島登高攻頂。"
    ],
    meals:"早：飯店內用 ｜ 午：離島簡餐 ｜ 晚：Nora Buri 飯店自助晚餐",
    hotel:"🏨 住宿：Nora Buri Resort & Spa (Deluxe Hillside) 或同級",
    note:"⚠️ 經典跳島體驗二選一（請於報名同時確認您的選項！）。船家小費建議每人 50~100 泰銖。",
    dress:"🌊 穿著指南：出發前請先將泳衣換穿內穿，搭配水母衣與防滑涉水鞋（記得提前吃暈船藥）。"
  },
  4:{
    title:"Day 4｜睡到自然醒 ｜ 專屬微醺時光",
    weather:"☀️ 溫暖晴朗 26°C ~ 31°C",
    meeting:"⏰ 全日自由活動（無早起集合壓力）",
    highlights:[
      "睡到自然醒，享用 Nora Buri 早餐，漫步私人沙灘、無邊際泳池放空或健身房。",
      "建議自費（需提前預訂，依 6 人車資計）：A. 溶洞 Spa Cave Rai Ra Spa（二人一室 1.5~2.5 小時，約 2,800~3,600 泰銖含接送）；B. 九人座接送每趟約 500 泰銖。"
    ],
    meals:"早：飯店內用 ｜ 午：為方便遊玩，敬請自理 ｜ 晚：為方便遊玩，敬請自理",
    hotel:"🏨 住宿：Nora Buri Resort & Spa (Deluxe Hillside) 同級",
    note:"💡 島上嘟嘟車約 80~150 泰銖；SPA 按摩小費約 100~200 泰銖。",
    dress:"👗 穿著指南：度假洋裝、草帽、太陽眼鏡，盡情享受慢活假期。"
  },
  5:{
    title:"Day 5｜蘇梅島 ➔ 中央百貨購物廣場 ➔ 桃園機場",
    weather:"☀️ 晴朗舒適 26°C ~ 30°C",
    meeting:"⏰ 依退房與接駁時間集合（SL7304 17:00 起飛）",
    highlights:[
      "蘇梅島自由享樂後搭船返回素叻府。",
      "中央百貨購物廣場 (CentralPlaza Surat Thani)：把握最後採買與用餐時光。",
      "素叻他尼 ➔ 桃園機場：搭乘泰獅航空專機平安返台（22:10 抵達）。"
    ],
    meals:"早：飯店內用 ｜ 午：中央百貨廣場，敬請自理 ｜ 晚：機上小點",
    hotel:"🏠 溫暖的家",
    note:"⚠️ 退房請再次檢查保險箱、充電器、手機與陽台衣物；貴重物品請隨身攜帶。",
    dress:"🧥 穿著指南：建議將厚外套放在手提行李最上層，返抵台灣下機即可穿上。"
  }
};
window.TRIP_DATA.currency.quickAmounts = [50,100,500,2800];
window.TRIP_DATA.phrases = [
  {zh:"不好意思，請問洗手間在哪裡？",en:"Excuse me, where is the restroom?",th:"ขอโทษครับ ห้องน้ำอยู่ที่ไหนครับ",audioEn:"../../audio/phrases/Excuse%20me%2C%20where%20is%20the%20restroom_.mp3",audioTh:"../../audio/phrases/%E0%B8%82%E0%B8%AD%E0%B9%82%E0%B8%97%E0%B8%A9%E0%B8%84%E0%B8%A3%E0%B8%B1%E0%B8%9A%20%E0%B8%AB%E0%B9%89%E0%B8%AD%E0%B8%87%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%AD%E0%B8%A2%E0%B8%B9%E0%B9%88%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B9%84%E0%B8%AB%E0%B8%99%E0%B8%84%E0%B8%A3%E0%B8%B1%E0%B8%9A.mp3"},
  {zh:"這個多少錢？可以便宜一點嗎？",en:"How much is this? Can you give me a discount?",th:"อันนี้ราคาเท่าไหร่ครับ ลดหน่อยได้ไหมครับ",audioEn:"../../audio/phrases/How%20much%20is%20this_%20Can%20you%20give%20me%20a%20discount_.mp3",audioTh:"../../audio/phrases/%E0%B8%AD%E0%B8%B1%E0%B8%99%E0%B8%99%E0%B8%B5%E0%B9%89%E0%B8%A3%E0%B8%B2%E0%B8%84%E0%B8%B2%E0%B9%80%E0%B8%97%E0%B9%88%E0%B8%B2%E0%B9%84%E0%B8%AB%E0%B8%A3%E0%B9%88%E0%B8%84%E0%B8%A3%E0%B8%B1%E0%B8%9A%20%E0%B8%A5%E0%B8%94%E0%B8%AB%E0%B8%99%E0%B9%88%E0%B8%AD%E0%B8%A2%E0%B9%84%E0%B8%94%E0%B9%89%E0%B9%84%E0%B8%AB%E0%B8%A1%E0%B8%84%E0%B8%A3%E0%B8%B1%E0%B8%9A.mp3"},
  {zh:"不要辣（不加辣椒）。",en:"No chili, please.",th:"ไม่ใส่พริกครับ",audioEn:"../../audio/phrases/No%20chili%2C%20please.mp3",audioTh:"../../audio/phrases/%E0%B9%84%E0%B8%A1%E0%B9%88%E0%B9%83%E0%B8%AA%E0%B9%88%E0%B8%9E%E0%B8%A3%E0%B8%B4%E0%B8%81%E0%B8%84%E0%B8%A3%E0%B8%B1%E0%B8%9A.mp3"},
  {zh:"謝謝，這趟旅程非常棒！",en:"Thank you. This trip has been wonderful!",th:"ขอบคุณครับ ทริปนี้สนุกมากครับ",audioEn:"../../audio/phrases/Thank%20you.%20This%20trip%20has%20been%20wonderful!.mp3",audioTh:"../../audio/phrases/%E0%B8%82%E0%B8%AD%E0%B8%9A%E0%B8%84%E0%B8%B8%E0%B8%93%E0%B8%84%E0%B8%A3%E0%B8%B1%E0%B8%9A%20%E0%B8%97%E0%B8%A3%E0%B8%B4%E0%B8%9B%E0%B8%99%E0%B8%B5%E0%B9%89%E0%B8%AA%E0%B8%99%E0%B8%B8%E0%B8%81%E0%B8%A1%E0%B8%B2%E0%B8%81%E0%B8%84%E0%B8%A3%E0%B8%B1%E0%B8%9A.mp3"}
];
window.TRIP_DATA.flightBaggage = "託運行李：每人限重 20 公斤；手提行李：每人限重 7 公斤（含隨身包）";
window.TRIP_DATA.promises = ["獨家代理","免轉機","全程無購物","保證住宿","嚴選美食","保證成行"];
window.TRIP_DATA.travelNotes = [
  {label:"🛂 泰國免簽政策",value:"台灣護照（效期需滿 6 個月以上）享免簽入境（停留最長 60 天，依官方最新公告為準）。"},
  {label:"💰 小費提醒",value:"導遊及領隊服務小費：每人每日 NT$300 × 5 天 = NT$1,500（行程表備註另有 3 天標示，請依行前說明會為準）。離島船家小費建議 50~100 泰銖；SPA 小費約 100~200 泰銖。"},
  {label:"🛏️ 房型與訂金提醒",value:"訂金 NT$25,000/人（確認後 2 天內繳交）；小孩不佔床（2~未滿12歲）減 NT$3,000；海島多為大床，加床多為行軍床。"}
];
window.TRIP_DATA.baggageRules = [
  {title:"🎒 必須「隨身手提」上飛機",items:[
    {label:"🔋 行動電源、備用鋰電池",value:"嚴禁放進託運行李！須標示清楚容量（100Wh 以下）。"},
    {label:"🛂 護照正本（效期 6 個月以上）與現金",value:"泰國海關抽查規定：每人需備等值 1 萬泰銖（或等值台幣/美金）現金。"},
    {label:"💊 個人常備慢性病藥、暈船藥",value:"建議隨身攜帶，避免託運行李延誤或機上需要。"}
  ]},
  {title:"🧳 必須「放進行李箱託運」",items:[
    {label:"🧴 超過 100ml 的液體與防曬乳",value:"乳液、防曬噴霧、化妝水單瓶超過 100ml 必須託運。"},
    {label:"✂️ 剪刀、指甲刀、修眉刀",value:"所有尖銳物品皆不可隨身攜帶。"},
    {label:"🥤 保溫瓶注意事項",value:"隨身攜帶過安檢前，務必將水完全倒空！"}
  ]}
];
window.TRIP_DATA.emergency = [
  {label:"👮 泰國觀光警察（24小時英文/中文翻譯支援）",value:"1155",phone:"1155"},
  {label:"🚑 泰國緊急救護車專線",value:"1669",phone:"1669"},
  {label:"🇹🇼 駐泰國台北經濟文化辦事處（急難救助）",value:"泰國境內直撥：081-666-4006；地址：40/64 Vibhavadi-Rangsit 66, Bangkok",phone:"+66816664006"}
];
window.TRIP_DATA.currency.rateToTwd = 0.95;
window.TRIP_DATA.currency.rateDate = "原始 HTML 設定值：0.95；請依出團前確認匯率調整";

window.TRIP_DATA.reviewUrl = "https://g.page/r/Ce_gpNJ_AaFXEBM/review";
