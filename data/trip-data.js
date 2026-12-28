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
    { zh: "不好意思，請問洗手間在哪裡？", en: "Excuse me, where is the restroom?" },
    { zh: "這個多少錢？可以算便宜一點嗎？", en: "How much is this? Any discount?" },
    { zh: "不要辣（不加辣椒）。", en: "No spicy, please." },
    { zh: "謝謝，這趟旅程非常棒！", en: "Thank you, this trip is wonderful!" }
  ],
  quiz: [
    { q: "泰國入境對電子煙／加熱煙的規定為何？", options: ["隨身攜帶 1 支即可", "放託運行李就沒事", "禁止攜帶，請勿攜入"], answer: 2, explain: "請勿攜帶電子煙或加熱煙入境，相關規定及罰則以官方公告為準。" },
    { q: "行動電源應該放在哪裡？", options: ["放進大行李箱託運", "依航空規定隨身手提", "交給船家保管"], answer: 1, explain: "行動電源及備用鋰電池須依航空公司規定攜帶，通常不得託運。" },
    { q: "參觀富貴金色大佛時，穿著要注意什麼？", options: ["泳衣加海灘褲", "過膝長褲／長裙與有袖上衣", "露背背心與短褲"], answer: 1, explain: "參訪寺廟請穿著端莊，避免過短或無袖衣物。" },
    { q: "搭快艇出海跳島前，暈船藥建議何時服用？", options: ["依藥品說明及個人狀況提前服用", "回飯店再吃", "跳島結束後吃"], answer: 0, explain: "請依藥品標示及醫師／藥師建議服用，不同藥品時間可能不同。" },
    { q: "2027/02/06 去程集合時間與地點是？", options: ["06:00 松山機場", "09:15 桃園第一航廈泰獅航空 1 號櫃檯旁", "14:00 桃園第二航廈"], answer: 1, explain: "集合時間為 2027/02/06 早上 09:15，桃園第一航廈泰獅航空 1 號櫃檯旁。" }
  ]
};