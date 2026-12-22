/* 所有固定旅遊資料（來源：使用者提供之行程內容，未經編造） */
window.TRIP_DATA = {
  meta: {
    title: '日本跨年雙城：北海道 & 福岡',
    version: 'v1.2.1',
    updatedAt: '2026/12/22',
    startDate: '2026-12-27',
    endDate: '2027-01-05',
    nights: 9,
    daysCount: 10,
    travelers: ['戴嘉瑩', '陳昱霖'],
    reportedHotelTotalTwd: 36493
  },

  flights: [
    {
      id: 'flight-out',
      label: '去程',
      region: 'hokkaido',
      date: '2026-12-27',
      weekday: '日',
      airline: '台灣虎航',
      flightNo: 'IT234',
      fromCode: 'TPE',
      fromName: '桃園國際機場（第一航廈）',
      departTime: '06:15',
      toCode: 'CTS',
      toName: '新千歲機場',
      arriveTime: '10:55',
      costTwd: 26258,
      costNote: '2 人合計'
    },
    {
      id: 'flight-domestic',
      label: '國內線',
      region: 'fukuoka',
      date: '2027-01-01',
      weekday: '五',
      airline: '日本航空',
      flightNo: 'JL3510',
      fromCode: 'CTS',
      fromName: '新千歲機場',
      departTime: '11:05',
      toCode: 'FUK',
      toName: '福岡機場',
      arriveTime: '13:50',
      costTwd: 6993,
      costNote: '2 人合計'
    },
    {
      id: 'flight-return',
      label: '回程',
      region: 'fukuoka',
      date: '2027-01-05',
      weekday: '二',
      airline: '台灣虎航',
      flightNo: 'IT271',
      fromCode: 'FUK',
      fromName: '福岡機場（國際線航廈）',
      departTime: '19:55',
      toCode: 'KHH',
      toName: '高雄國際機場',
      arriveTime: '21:55',
      costTwd: 18939,
      costNote: '2 人合計'
    }
  ],

  hotels: [
    {
      id: 'jr-inn-sapporo',
      name: 'JR Inn 札幌站南口',
      city: '札幌',
      region: 'hokkaido',
      checkInDate: '12/27',
      checkOutDate: '12/30',
      nights: 3,
      checkInTime: '15:00',
      checkOutTime: '10:00',
      roomInfo: '已由小型雙人房升等為雙床房（Twin Room）',
      paidOnlineTwd: 8596,
      onsiteUpgradeJpy: 19000,
      onsiteUpgradeNote: '3 晚合計，2 人',
      onsiteExtraJpy: 0,
      onsiteExtraLabel: '',
      onsiteTaxNote: '',
      breakfast: '未預訂；若當天需要可在早上至櫃檯購買餐券（每人 1,000 日圓）。',
      notes: '資料出處：JRイン札幌駅南口 飯店回信。',
      mapQuery: 'JRイン札幌駅南口 札幌'
    },
    {
      id: 'toya-nonokaze',
      name: '湖景 TOYA 乃之風渡假酒店',
      city: '洞爺湖',
      region: 'hokkaido',
      checkInDate: '12/30',
      checkOutDate: '12/31',
      nights: 1,
      checkInTime: '15:00',
      checkOutTime: '資料未提供',
      roomInfo: '含當日晚餐與翌日早餐（原文未註明退房時間；隔天 10:00 接駁車發車返回札幌車站）',
      paidOnlineTwd: 9479,
      onsiteUpgradeJpy: 0,
      onsiteUpgradeNote: '',
      onsiteExtraJpy: 4400,
      onsiteExtraLabel: '貸切風呂（50 分鐘，含稅及溫泉稅，現場支付）',
      onsiteTaxNote: '',
      breakfast: '已含當日晚餐（豪華自助餐）與翌日早餐（自助早餐）。',
      notes: '已預約 12/30 13:30 札幌車站發車免費接駁車、12/31 10:00 飯店發車返回札幌車站。另預約 12/30 21:00 貸切風呂（50 分鐘，費用 4,400 日圓／包間，現場支付）。',
      mapQuery: 'ザ・レイクビューTOYA乃の風リゾート 洞爺湖'
    },
    {
      id: 'sotetsu-susukino',
      name: '相鐵 Fresa Inn 札幌薄野',
      city: '札幌',
      region: 'hokkaido',
      checkInDate: '12/31',
      checkOutDate: '01/01',
      nights: 1,
      checkInTime: '15:00',
      checkOutTime: '11:00',
      roomInfo: '已由標準雙人房升等為高級雙人房（Superior Double Room，160cm 大床）',
      paidOnlineTwd: 2978,
      onsiteUpgradeJpy: 2400,
      onsiteUpgradeNote: '2 人',
      onsiteExtraJpy: 0,
      onsiteExtraLabel: '',
      onsiteTaxNote: '',
      breakfast: '未預訂；若當天需要，直接在大廳自動售票機購票（每人 1,760 日圓）。',
      notes: '飯店端已確認升等。',
      mapQuery: '相鉄フレッサイン 札幌すすきの'
    },
    {
      id: 's-peria-hakata',
      name: 'S-Peria Hotel 博多',
      city: '福岡',
      region: 'fukuoka',
      checkInDate: '01/01',
      checkOutDate: '01/05',
      nights: 4,
      checkInTime: '15:00',
      checkOutTime: '11:00',
      roomInfo: '01/01 第 1 晚維持原標準雙人房；01/02 – 01/05 後 3 晚升等為雙床房（Twin Room）。',
      paidOnlineTwd: 11589,
      onsiteUpgradeJpy: 13860,
      onsiteUpgradeNote: '後 3 晚差額，2 人',
      onsiteExtraJpy: 0,
      onsiteExtraLabel: '',
      onsiteTaxNote: '另需於入住時依規定繳納福岡市住宿稅（金額資料未提供）。',
      breakfast: '未預訂；當天若需要可向櫃檯現場以每人 2,000 日圓加購。',
      notes: '1/2 早上 11:00 前需退房寄放行李，待當天市區行程結束後再回櫃檯領取新房卡。',
      mapQuery: 'エスペリアホテル博多 福岡'
    }
  ],

  days: [
    {
      day: 1,
      date: '2026-12-27',
      weekday: '日',
      region: 'hokkaido',
      title: '札幌市區與湯咖哩',
      stayHotelId: 'jr-inn-sapporo',
      items: [
        {
          time: '時間未定',
          icon: 'passport',
          title: '桃園國際機場第一航廈報到',
          transport: '',
          notes: 'IT234 06:15 起飛，建議 04:00 前抵達機場；前一晚可考慮住機場附近，大眾運輸可能趕不上這個時間。',
          mapQuery: '桃園國際機場第一航廈'
        },
        {
          time: '06:15-10:55',
          icon: 'plane',
          title: 'TPE 桃園國際機場 → CTS 新千歲機場',
          transport: '飛機（台灣虎航 IT234）',
          notes: '',
          mapQuery: '新千歲機場 北海道'
        },
        {
          time: '11:00-13:00',
          icon: 'train',
          title: '入境通關、前往札幌',
          transport: 'JR 快速 Airport 號',
          notes: '',
          mapQuery: '札幌車站 北海道'
        },
        {
          time: '15:00後',
          icon: 'hotel',
          title: 'JR Inn 札幌站南口 Check-in（放行李）',
          transport: '',
          notes: '現場需補 3 晚升等差額 19,000 日圓（雙床房）。',
          mapQuery: 'JRイン札幌駅南口 札幌'
        },
        {
          time: '15:30後',
          icon: 'bag',
          title: '挑 HOKA 鞋子（店家待確認）',
          transport: '',
          notes: '札幌的 HOKA 取扱店多在市區外圍（如スポーツデポ、メガスポーツ、ゼビオ、石井スポーツ），尚未指定店家。出發前請先查店家地址與庫存，再決定是否前往；若時間不夠，D8 福岡 Alpen 保留為備案。',
          check: '店家與庫存需確認',
          mapQuery: 'HOKA 取扱店 札幌'
        },
        {
          time: '16:00後',
          icon: 'bag',
          title: '狸小路商店街逛街採買',
          transport: '',
          notes: '',
          mapQuery: '狸小路商店街 札幌'
        },
        {
          time: '時間未定',
          icon: 'food',
          title: '晚餐：Soup Curry Treasure（湯咖哩）',
          transport: '',
          notes: '',
          mapQuery: 'Soup Curry Treasure 札幌'
        }
      ]
    },
    {
      day: 2,
      date: '2026-12-28',
      weekday: '一',
      region: 'hokkaido',
      title: '北海道神宮、帝王蟹會席與藻岩山夜景',
      stayHotelId: 'jr-inn-sapporo',
      items: [
        {
          time: '09:30-10:30',
          icon: 'food',
          title: '二條市場',
          transport: '',
          notes: '隨意逛逛買水果或喝杯咖啡，留肚子給中午大餐。',
          mapQuery: '二條市場 札幌'
        },
        {
          time: '11:00-12:30',
          icon: 'shrine',
          title: '北海道神宮參拜',
          transport: '地鐵東西線至圓山公園站＋步行',
          notes: '雪中神宮很美。',
          mapQuery: '北海道神宮 札幌'
        },
        {
          time: '13:30-15:00',
          icon: 'food',
          title: '午餐：氷雪の門（冰雪之門）',
          transport: '',
          notes: '預約編號 #87384。位於薄野，享用「たらば蟹コース」（已備註一人份刺身改為烤／蒸熟食）。',
          mapQuery: '氷雪の門 札幌'
        },
        {
          time: '15:30-17:30',
          icon: 'cablecar',
          title: '藻岩山纜車',
          check: '冬季運轉時間需確認',
          transport: '札幌市電至纜車入口站 → 藻岩山纜車',
          notes: '從薄野直接搭札幌市電（路面電車）至「纜車入口站」，上山看日落轉黑夜的日本新三大夜景。',
          mapQuery: '藻岩山纜車 札幌'
        },
        {
          time: '18:30',
          icon: 'food',
          title: '晚餐：一幻拉麵 總本店',
          transport: '市電至東本願寺前站＋步行',
          notes: '下山後搭市電至「東本願寺前站」步行即達；也可視飽足感改吃輕食，或直接到 AEON 買草莓與熟食。',
          mapQuery: 'えびそば一幻 総本店 札幌'
        }
      ]
    },
    {
      day: 3,
      date: '2026-12-29',
      weekday: '二',
      region: 'hokkaido',
      title: '小樽浪漫雪景與札幌車站／狸小路採買',
      stayHotelId: 'jr-inn-sapporo',
      items: [
        {
          time: '09:00-10:00',
          icon: 'train',
          title: '前往小樽',
          transport: 'JR 函館本線',
          notes: '',
          mapQuery: '小樽站 北海道'
        },
        {
          time: '10:00-12:30',
          icon: 'walk',
          title: '小樽運河、堺町通商店街',
          check: '年末商店營業時間需確認',
          transport: '步行',
          notes: '逛北一硝子館、小樽音樂盒堂等室內特色商店。',
          mapQuery: '小樽運河 小樽'
        },
        {
          time: '13:00-14:00',
          icon: 'food',
          title: '午餐：小樽三角市場、堺町通熟食或 Cafe BaaL（カフェバール）',
          check: '年末營業需電話確認',
          transport: '步行',
          notes: '從堺町通步行返回小樽站附近用餐；可選義大利麵或牛排丼，預算約每人 1,000–2,000 日圓。若點牛排，可依需求請店家充分煎熟。地址：小樽市稲穂 3-8-10，距小樽站約步行 2 分鐘。可能需要候位，建議預留時間；12/29 年末營業情況請行前向店家確認（電話：0134-22-2282）。若休息或候位過久，可改至小樽三角市場或其他餐廳用餐。',
          mapQuery: 'Cafe BaaL 小樽市稲穂3-8-10'
        },
        {
          time: '14:30-15:30',
          icon: 'train',
          title: '返回札幌車站',
          transport: 'JR 函館本線',
          notes: '',
          mapQuery: '札幌車站 北海道'
        },
        {
          time: '15:30-19:00',
          icon: 'bag',
          title: '札幌車站 Stellar Place、大丸百貨、狸小路商圈',
          transport: '地下步行空間（チ・カ・ホ）',
          notes: '經地下步行空間（チ・カ・ホ）往南逛，集中採買藥妝、冬季服飾與伴手禮。',
          mapQuery: '札幌 Stellar Place'
        },
        {
          time: '19:30',
          icon: 'food',
          title: '晚餐：札幌市區彈性用餐',
          transport: '',
          notes: '可在 Stellar Place 6 樓吃「仙台利久牛舌」（也有海鮮與豬肉定食），或到狸小路周邊找湯咖哩／海鮮居酒屋，完全不受訂位時間限制。',
          mapQuery: '牛たん炭焼 利久 札幌ステラプレイス'
        }
      ]
    },
    {
      day: 4,
      date: '2026-12-30',
      weekday: '三',
      region: 'hokkaido',
      title: '洞爺湖',
      stayHotelId: 'toya-nonokaze',
      items: [
        {
          time: '08:30-10:00',
          icon: 'food',
          title: '札幌二條市場（結束後回 JR Inn 退房）',
          check: '年末營業時間需確認',
          transport: '',
          notes: '可吃輕食或熟食海鮮，結束後回 JR Inn 札幌站南口退房（10:00 Check-out）。',
          mapQuery: '二條市場 札幌'
        },
        {
          time: '午餐時段',
          icon: 'food',
          title: '午餐：札幌站美食街（JR Tower／大丸 8F）',
          transport: '',
          notes: '搭接駁車前於札幌站美食街用餐。10:00 退房後到 13:15 集合之間有空檔，行李可寄放札幌站投幣置物櫃（需確認空位）。',
          mapQuery: '大丸札幌店'
        },
        {
          time: '13:15-16:00',
          icon: 'bus',
          title: '前往洞爺湖乃之風渡假酒店',
          transport: '免費接駁巴士',
          notes: '13:15 前抵達「JR札幌站北口團體巴士乘車處」集合（尋找穿著黃色上衣舉牌的工作人員），13:30 發車，預計 16:00 抵達酒店。中途會停靠休息 1 次。',
          mapQuery: 'JR札幌駅北口 札幌'
        },
        {
          time: '16:00後',
          icon: 'hotel',
          title: '湖景 TOYA 乃之風渡假酒店 Check-in',
          transport: '',
          notes: '',
          mapQuery: 'ザ・レイクビューTOYA乃の風リゾート 洞爺湖'
        },
        {
          time: '時間未定',
          icon: 'food',
          title: '晚餐：飯店內北海道豪華自助餐',
          transport: '',
          notes: '住宿方案已含晚餐。',
          mapQuery: 'ザ・レイクビューTOYA乃の風リゾート 洞爺湖'
        },
        {
          time: '21:00-21:50',
          icon: 'bath',
          title: '飯店貸切風呂',
          transport: '',
          notes: '費用 4,400 日圓／包間（含稅及溫泉稅），現場支付。',
          mapQuery: 'ザ・レイクビューTOYA乃の風リゾート 洞爺湖'
        }
      ]
    },
    {
      day: 5,
      date: '2026-12-31',
      weekday: '四',
      region: 'hokkaido',
      title: '重返札幌與日本除夕（大晦日）跨年',
      stayHotelId: 'sotetsu-susukino',
      items: [
        {
          time: '早餐時段',
          icon: 'food',
          title: '乃之風自助早餐',
          transport: '',
          notes: '住宿方案已含早餐。',
          mapQuery: ''
        },
        {
          time: '10:00',
          icon: 'bus',
          title: '返回札幌站',
          transport: '免費接駁巴士',
          notes: '搭乘乃之風免費接駁巴士返回札幌站。',
          mapQuery: '札幌車站 北海道'
        },
        {
          time: '約 12:30',
          icon: 'food',
          title: '午餐：札幌站內美食街用餐',
          transport: '',
          notes: '',
          mapQuery: '札幌車站 北海道'
        },
        {
          time: '下午',
          icon: 'hotel',
          title: '相鐵 Fresa Inn 札幌薄野寄放行李，薄野／大通逛街',
          transport: '',
          notes: '15:00 後可 Check-in，現場補高級雙人房差額 2,400 日圓。',
          mapQuery: '相鉄フレッサイン 札幌すすきの'
        },
        {
          time: '晚餐時段',
          icon: 'food',
          title: '晚餐：根室花丸 COCONO SUSUKINO 店',
          check: '跨年夜營業與排隊狀況需確認',
          transport: '',
          notes: '建議 16:30～17:00 先抽牌。備案：至同棟 B1 AEON 超市外帶壽司與草莓優格，回飯店享用。',
          mapQuery: '根室花まる COCONO SUSUKINO 札幌'
        },
        {
          time: '20:00後',
          icon: 'sparkle',
          title: '跨年夜（視當天氣溫與體力二選一）',
          check: '深夜交通（地鐵／計程車）需確認',
          transport: '',
          notes: '方案 A（戶外熱鬧體驗）：回飯店休息至 23:00，前往北海道神宮或成田山札幌別院體驗「除夕敲鐘」與新年「初詣」，逛雪地屋台攤販吃點心。\n方案 B（溫暖耍廢體驗）：早點回相鐵飯店吹暖氣，看《紅白歌唱大賽》轉播，開箱下午買的生魚片、炸物與啤酒跨年。',
          mapQuery: '北海道神宮 札幌'
        }
      ]
    },
    {
      day: 6,
      date: '2027-01-01',
      weekday: '五',
      region: 'fukuoka',
      title: '北海道 → 福岡',
      stayHotelId: 's-peria-hakata',
      items: [
        {
          time: '08:00前',
          icon: 'hotel',
          title: '相鐵 Fresa Inn 札幌薄野退房，前往新千歲機場',
          transport: '',
          notes: '原文未標明前往新千歲機場的交通方式。',
          mapQuery: '新千歲機場 北海道'
        },
        {
          time: '11:05-13:50',
          icon: 'plane',
          title: 'CTS 新千歲機場 → FUK 福岡機場',
          transport: '飛機（日本航空 JL3510）',
          notes: '北海道冬季可能因降雪延誤，當天福岡未排需要預約的行程。',
          mapQuery: '福岡機場'
        },
        {
          time: '下午',
          icon: 'train',
          title: '前往博多車站（約 5 分鐘）',
          transport: '福岡市營地鐵',
          notes: '',
          mapQuery: '博多車站 福岡'
        },
        {
          time: '15:00後',
          icon: 'hotel',
          title: 'S-Peria Hotel 博多 Check-in',
          transport: '',
          notes: '第 1 晚為標準雙人房；入住時需補後 3 晚升等差額 13,860 日圓，並依規定繳納福岡市住宿稅。',
          mapQuery: 'エスペリアホテル博多 福岡'
        },
        {
          time: '16:30-18:00',
          icon: 'shrine',
          title: '櫛田神社（體驗日本元旦初詣氣氛）',
          transport: '',
          notes: '',
          mapQuery: '櫛田神社 福岡'
        },
        {
          time: '18:30',
          icon: 'food',
          title: '晚餐：一蘭拉麵 總本店',
          transport: '',
          notes: '位於中洲川端站，朝聖整棟的一蘭總部，元旦照常 24 小時營業。',
          mapQuery: '一蘭 本社総本店 福岡'
        }
      ]
    },
    {
      day: 7,
      date: '2027-01-02',
      weekday: '六',
      region: 'fukuoka',
      title: '福岡市區與初賣福袋',
      stayHotelId: 's-peria-hakata',
      items: [
        {
          time: '10:00-12:30',
          icon: 'bag',
          title: '天神地下街、博多運河城',
          transport: '',
          notes: '提醒：當日 11:00 前須先退房寄放行李（晚上回櫃檯領取新雙床房房卡）。多數百貨於 1/2 開市，可逛新年福袋。建議 1/1 入住時先詢問櫃檯，1/2 是否可提早領取新房卡並直接放行李。',
          check: '初賣營業時間需確認',
          mapQuery: '博多運河城 福岡'
        },
        {
          time: '12:30-13:40',
          icon: 'food',
          title: '午餐：Pietro（ピエトロ）義大利麵',
          transport: '',
          notes: '福岡在地義式名店，各自點海鮮時蔬或牛肉義大利麵，省時順路。',
          mapQuery: 'ピエトロ 天神 福岡'
        },
        {
          time: '14:30-18:00',
          icon: 'bag',
          title: '天神商圈或大名區逛街',
          transport: '',
          notes: '',
          mapQuery: '大名 福岡'
        },
        {
          time: '18:30',
          icon: 'food',
          title: '晚餐：炉端とおでん 呼炉凪来 天神店',
          transport: '',
          notes: '室內關東煮＋海鮮爐端燒。',
          mapQuery: '呼炉凪来 天神店 福岡'
        }
      ]
    },
    {
      day: 8,
      date: '2027-01-03',
      weekday: '日',
      region: 'fukuoka',
      title: '太宰府、挑 HOKA、天神晚餐',
      stayHotelId: 's-peria-hakata',
      items: [
        {
          time: '早餐時段',
          icon: 'coffee',
          title: '早餐：博多站地下街或天神買輕食咖啡',
          transport: '',
          notes: '不加購 S-Peria 飯店早餐。',
          mapQuery: '博多站地下街 福岡'
        },
        {
          time: '上午',
          icon: 'shrine',
          title: '太宰府天滿宮參拜、吃現烤梅枝餅',
          transport: '西鐵',
          notes: '拿掉柳川行程，步調輕鬆。',
          check: '新年期間參道人潮與店家營業時間需確認',
          mapQuery: '太宰府天滿宮 福岡'
        },
        {
          time: '午餐時段',
          icon: 'food',
          title: '午餐：太宰府表參道用餐',
          transport: '',
          notes: '原行程未指定午餐店家，現場挑選即可。',
          mapQuery: '太宰府天滿宮 表参道'
        },
        {
          time: '下午',
          icon: 'bag',
          title: '博多運河城 Alpen FUKUOKA（挑 HOKA 鞋子，備案）',
          transport: '',
          notes: '若 D1 在北海道已買到，可改為單純逛街。營業至 21:00，全室內試穿並辦理退稅（需攜帶護照原件）。',
          mapQuery: 'Alpen FUKUOKA キャナルシティ博多'
        },
        {
          time: '晚餐時段',
          icon: 'food',
          title: '晚餐：天神／中洲彈性用餐',
          transport: '',
          notes: '海鮮鐵板燒或炭烤海鮮，如磯貝。福岡塔與 MARK IS 晚餐已移到 D9。',
          mapQuery: '磯貝 天神 福岡'
        },
        {
          time: '晚間',
          icon: 'bag',
          title: '回飯店前採買水果與優格',
          transport: '',
          notes: '博多阪急 B1 於 20:00 打烊，晚餐後請先確認時間；來不及就改去 24 小時的 Sunny 駅南店。',
          mapQuery: 'Sunny 駅南店 福岡'
        }
      ]
    },
    {
      day: 9,
      date: '2027-01-04',
      weekday: '一',
      region: 'fukuoka',
      title: 'teamLab、天神、福岡塔夜景與 MARK IS 晚餐',
      stayHotelId: 's-peria-hakata',
      items: [
        {
          time: '早餐時段',
          icon: 'coffee',
          title: '早餐：飯店附近或博多站輕食',
          transport: '',
          notes: 'teamLab 10:00 入場前先吃完；MARK IS 多半 10:00 才開門，不建議當早餐地點。',
          mapQuery: '博多車站 福岡'
        },
        {
          time: '10:00-12:30',
          icon: 'camera',
          title: 'BOSS E・ZO FUKUOKA（teamLab 沉浸式光影展）',
          transport: '',
          notes: '',
          check: '通常需事先預約時段票，請至官網確認',
          mapQuery: 'BOSS E・ZO FUKUOKA'
        },
        {
          time: '12:30-13:20',
          icon: 'food',
          title: '午餐：MARK IS 福岡ももち',
          transport: '',
          notes: 'teamLab 結束後就近用餐，13:20 前需動身前往天神（西川 14:00 預約）。',
          mapQuery: 'MARK IS 福岡ももち'
        },
        {
          time: '14:00-14:40',
          icon: 'bed',
          title: '西川展示場福岡（雙人預約：訂製枕頭諮詢）',
          transport: '',
          notes: '從百道濱前往天神需預留移動時間，請提早出發。',
          mapQuery: '西川 天神 福岡'
        },
        {
          time: '14:40-16:30',
          icon: 'bag',
          title: '大名商圈與天神地下街',
          transport: '',
          notes: '逛日系選品店、古著與百貨初賣折扣。',
          mapQuery: '天神地下街 福岡'
        },
        {
          time: '17:00-18:00',
          icon: 'camera',
          title: '福岡塔觀景台（博多灣夕陽／夜景）',
          transport: '',
          notes: '營業至 22:00。1 月初日落約 17:30 前後，由天神前往百道濱需預留移動時間。',
          check: '日落與營業時間需確認',
          mapQuery: '福岡塔'
        },
        {
          time: '18:30',
          icon: 'food',
          title: '晚餐：MARK IS 福岡ももち',
          transport: '步行',
          notes: '福岡塔隔壁，美食街與部分餐廳營業至 21:00–22:00，不用訂位、全室內。可從 2F/3F 的日式定食（おぼんdeごはん）、博多天婦羅（たかお）、名島亭拉麵，或 Kanazawa Maimon Sushi（生熟食可分開點）中挑一間。',
          mapQuery: 'MARK IS 福岡ももち'
        },
        {
          time: '20:30',
          icon: 'food',
          title: '宵夜：天神渡邊通屋台',
          transport: '',
          notes: '視體力與天氣決定是否加碼體驗；從百道濱返回天神需預留時間。',
          mapQuery: '渡辺通 屋台 福岡'
        }
      ]
    },
    {
      day: 10,
      date: '2027-01-05',
      weekday: '二',
      region: 'fukuoka',
      title: '福岡 → 高雄',
      stayHotelId: null,
      items: [
        {
          time: '11:00前',
          icon: 'hotel',
          title: 'S-Peria Hotel 博多退房（行李寄放飯店）',
          transport: '',
          notes: '',
          mapQuery: 'エスペリアホテル博多 福岡'
        },
        {
          time: '11:30-15:00',
          icon: 'bag',
          title: 'LaLaport 福岡',
          transport: '',
          notes: '看 1:1 實物大 ν 鋼彈，商城做最後採買。',
          mapQuery: 'ららぽーと福岡'
        },
        {
          time: '13:00',
          icon: 'food',
          title: '午餐：LaLaport 內美食街解決',
          transport: '',
          notes: '',
          mapQuery: 'ららぽーと福岡'
        },
        {
          time: '15:30-16:30',
          icon: 'bag',
          title: '購買伴手禮，回 S-Peria 飯店拿行李',
          transport: '',
          notes: '行李寄放在 S-Peria Hotel 博多（請確認取行李時間）。明太子、小雞蛋糕等伴手禮可在博多站購買。',
          mapQuery: '博多車站 福岡'
        },
        {
          time: '17:00',
          icon: 'train',
          title: '前往福岡機場國際線航廈',
          transport: '地鐵',
          notes: '福岡機場地鐵站位於國內線航廈，前往國際線航廈通常需再轉免費接駁巴士，請預留時間；IT271 19:55 起飛，建議至少 2 小時前抵達機場。',
          check: '接駁巴士與報到時間需確認',
          mapQuery: '福岡機場 國際線航廈'
        },
        {
          time: '19:55-21:55',
          icon: 'plane',
          title: 'FUK 福岡機場 → KHH 高雄國際機場',
          transport: '飛機（台灣虎航 IT271）',
          notes: '',
          mapQuery: '高雄國際機場'
        }
      ]
    }
  ],

  meals: [
    {
      date: '2026/12/27 (日)',
      region: 'hokkaido',
      breakfast: '機場或機上解決',
      lunch: '新千歲機場 2F 超商（Lawson / 7-Eleven）熱食或 3F 拉麵道場',
      dinner: 'Soup Curry Treasure（湯咖哩）',
      marketNote: 'COCONO SUSUKINO（AEON 札幌薄野店，開至 24:00）'
    },
    {
      date: '2026/12/28 (一)',
      region: 'hokkaido',
      breakfast: '二條市場水果或咖啡（可選）',
      lunch: '13:30 氷雪の門（帝王蟹會席，預約 #87384，一人份刺身改熟食）',
      dinner: '18:30 一幻拉麵 總本店（或改輕食，視飽足感決定）',
      marketNote: 'AEON 札幌薄野店；中午吃太飽可直接買草莓與熟食'
    },
    {
      date: '2026/12/29 (二)',
      region: 'hokkaido',
      breakfast: '札幌站超商或麵包（不加購飯店早餐）',
      lunch: '小樽三角市場、堺町通熟食或 Cafe BaaL',
      dinner: '19:30 札幌市區彈性用餐（海鮮居酒屋、湯咖哩或利久）',
      marketNote: 'AEON 札幌薄野店或大丸百貨 B1（20:00 打烊）'
    },
    {
      date: '2026/12/30 (三)',
      region: 'hokkaido',
      breakfast: '08:30 二條市場輕食或熟食海鮮（可選）',
      lunch: '札幌站美食街（JR Tower / 大丸 8F，搭接駁車前）',
      dinner: '乃之風 豪華自助餐',
      marketNote: 'Seicomart 洞爺湖溫泉店（步行約 3 分鐘）'
    },
    {
      date: '2026/12/31 (四)',
      region: 'hokkaido',
      breakfast: '乃之風 自助早餐',
      lunch: '約 12:30 札幌站內美食街（10:00 搭免費接駁車返回）',
      dinner: '根室花丸 COCONO SUSUKINO 店（建議 16:30～17:00 先抽牌；備案：同棟 B1 AEON 超市外帶壽司）',
      marketNote: 'COCONO SUSUKINO AEON 買草莓、優格回飯店跨年'
    },
    {
      date: '2027/01/01 (五)',
      region: 'fukuoka',
      breakfast: '新千歲機場解決（不加購飯店早餐）',
      lunch: '機場或機上解決（JL3510 飛福岡）',
      dinner: '18:30 一蘭拉麵 總本店',
      marketNote: '博多阪急 B1 或 Sunny 駅南店（24 小時）買甘王草莓'
    },
    {
      date: '2027/01/02 (六)',
      region: 'fukuoka',
      breakfast: '博多站地下街超商或咖啡廳（不加購早餐）',
      lunch: '12:30 Pietro（ピエトロ）義大利麵',
      dinner: '18:30 炉端とおでん 呼炉凪来 天神店（室內關東煮＋海鮮爐端燒）',
      marketNote: '博多阪急 B1（20:00 打烊）或 Sunny 駅南店'
    },
    {
      date: '2027/01/03 (日)',
      region: 'fukuoka',
      breakfast: '博多站地下街或天神隨手買輕食咖啡（不加購 S-Peria 飯店早餐）',
      lunch: '太宰府表參道用餐（現場挑選，並可順路吃現烤梅枝餅）',
      dinner: '天神／中洲彈性用餐（推薦海鮮鐵板燒或炭烤海鮮，如磯貝）',
      marketNote: '博多阪急 B1（20:00 打烊）或 Sunny 駅南店（24 小時）補水果與優格'
    },
    {
      date: '2027/01/04 (一)',
      region: 'fukuoka',
      breakfast: '飯店附近或博多站輕食（teamLab 10:00 入場前）',
      lunch: '12:30 MARK IS 福岡ももち（teamLab 結束後就近用餐）',
      dinner: '18:30 MARK IS 福岡ももち（福岡塔後；おぼんdeごはん、博多天婦羅たかお、名島亭拉麵或 Kanazawa Maimon Sushi）',
      marketNote: '回程路上到 Sunny 駅南店（24 小時）補齊水果與優格；博多阪急 B1 20:00 打烊，可能來不及'
    },
    {
      date: '2027/01/05 (二)',
      region: 'fukuoka',
      breakfast: '無特定安排（11:00 前退房，不加購早餐）',
      lunch: '13:00 LaLaport 福岡美食街',
      dinner: '福岡機場解決',
      marketNote: '—'
    }
  ],

  defaultPacking: [
    { category: '文件', text: '護照', note: '必備，確保效期在 6 個月以上。' },
    { category: '文件', text: '機票／住宿資料', note: '電子機票、飯店確認單（截圖或列印）。' },
    { category: '金錢', text: '現金／信用卡', note: '日幣現金、高回饋海外信用卡。' },
    { category: '交通', text: '交通卡', note: '實體或數位交通卡（如 Suica／ICOCA），福岡跟北海道皆通用。' },
    { category: '通關', text: 'Visit Japan Web', note: '建議入境前完成線上申報並截圖 QR Code。' },
    { category: '電子', text: '充電／行動電源', note: '轉接頭、快充線，行動電源請手提上機。日本電壓 100V，一般 3C 不需變壓器。' },
    { category: '衣物', text: '保暖防寒衣物', note: '發熱衣、防風防水外套、防滑好走的鞋。北海道冬季嚴寒，洋蔥式穿法最實在。' },
    { category: '其他', text: '常用藥品／保養', note: '腸胃藥、感冒藥、護唇膏、保濕乳液。日本室內暖氣極乾。' }
  ],

  defaultShopping: [
    { category: '服飾鞋包', text: '鞋子', note: '' },
    { category: '服飾鞋包', text: '皮包', note: '' },
    { category: '服飾鞋包', text: '衣服', note: '' },
    { category: '伴手禮', text: '伴手禮', note: '' },
    { category: '日常保健', text: '熱敷眼罩', note: '' },
    { category: '配件', text: '手錶', note: '' },
    { category: '日常保健', text: '乳液', note: '' },
    { category: '伴手禮', text: '干貝', note: '' }
  ],

  spotsByCity: [
    {
      city: '札幌',
      region: 'hokkaido',
      spots: [
        { name: '新千歲機場', type: '機場', note: 'D1 入境／D6 飛福岡', query: '新千歲機場 北海道' },
        { name: 'JR Inn 札幌站南口', type: '住宿', note: '12/27–12/30', query: 'JRイン札幌駅南口 札幌' },
        { name: '狸小路商店街', type: '景點／購物', note: 'D1、D3', query: '狸小路商店街 札幌' },
        { name: 'HOKA 取扱店（待確認）', type: '購物', note: 'D1 挑 HOKA 鞋子，札幌市區外圍為主，請先確認店家與庫存', query: 'HOKA 取扱店 札幌' },
        { name: 'Soup Curry Treasure', type: '餐廳', note: 'D1 晚餐（湯咖哩）', query: 'Soup Curry Treasure 札幌' },
        { name: '二條市場', type: '市場／美食', note: 'D2、D4 早上', query: '二條市場 札幌' },
        { name: '北海道神宮', type: '景點', note: 'D2 參拜／D5 跨年方案 A', query: '北海道神宮 札幌' },
        { name: '氷雪の門（冰雪之門）', type: '餐廳', note: 'D2 午餐（預約 #87384）', query: '氷雪の門 札幌' },
        { name: '藻岩山纜車', type: '景點', note: 'D2 傍晚夜景', query: '藻岩山纜車 札幌' },
        { name: '一幻拉麵 總本店', type: '餐廳', note: 'D2 晚餐', query: 'えびそば一幻 総本店 札幌' },
        { name: '札幌 Stellar Place', type: '購物', note: 'D3 傍晚（6F 有仙台利久牛舌）', query: '札幌 Stellar Place' },
        { name: '大丸百貨札幌店', type: '購物', note: 'D3、D4', query: '大丸札幌店' },
        { name: '相鐵 Fresa Inn 札幌薄野', type: '住宿', note: '12/31–01/01', query: '相鉄フレッサイン 札幌すすきの' },
        { name: '根室花丸 COCONO SUSUKINO 店', type: '餐廳', note: 'D5 晚餐（同棟 B1 為 AEON 超市）', query: '根室花まる COCONO SUSUKINO 札幌' },
        { name: '成田山札幌別院', type: '景點', note: 'D5 跨年方案 A 選項之一', query: '成田山札幌別院' }
      ]
    },
    {
      city: '小樽',
      region: 'hokkaido',
      spots: [
        { name: '小樽運河', type: '景點', note: 'D3 上午', query: '小樽運河 小樽' },
        { name: '堺町通商店街', type: '景點／購物', note: 'D3 上午（北一硝子館、小樽音樂盒堂）', query: '堺町通商店街 小樽' },
        { name: '小樽三角市場', type: '市場／美食', note: 'D3 午餐備選', query: '小樽三角市場' },
        { name: 'Cafe BaaL（カフェバール）', type: '餐廳', note: '小樽市稲穂 3-8-10／0134-22-2282', query: 'Cafe BaaL 小樽市稲穂3-8-10' }
      ]
    },
    {
      city: '洞爺湖',
      region: 'hokkaido',
      spots: [
        { name: '湖景 TOYA 乃之風渡假酒店', type: '住宿', note: '12/30–12/31（含早晚餐、貸切風呂）', query: 'ザ・レイクビューTOYA乃の風リゾート 洞爺湖' },
        { name: 'Seicomart 洞爺湖溫泉店', type: '超商', note: '步行約 3 分鐘', query: 'セイコーマート 洞爺湖温泉' }
      ]
    },
    {
      city: '福岡',
      region: 'fukuoka',
      spots: [
        { name: '福岡機場', type: '機場', note: 'D6 抵達／D10 回程', query: '福岡機場' },
        { name: 'S-Peria Hotel 博多', type: '住宿', note: '01/01–01/05', query: 'エスペリアホテル博多 福岡' },
        { name: '櫛田神社', type: '景點', note: 'D6 元旦初詣', query: '櫛田神社 福岡' },
        { name: '一蘭拉麵 總本店', type: '餐廳', note: 'D6 晚餐（中洲川端站）', query: '一蘭 本社総本店 福岡' },
        { name: '天神地下街', type: '購物', note: 'D7、D9', query: '天神地下街 福岡' },
        { name: '博多運河城', type: '購物', note: 'D7 早上／D8 下午', query: '博多運河城 福岡' },
        { name: 'Alpen FUKUOKA（博多運河城）', type: '購物', note: 'D8 下午挑 HOKA 鞋子備案、可辦退稅（營業至 21:00）', query: 'Alpen FUKUOKA キャナルシティ博多' },
        { name: 'Pietro（ピエトロ）義大利麵', type: '餐廳', note: 'D7 午餐', query: 'ピエトロ 天神 福岡' },
        { name: '大名商圈', type: '購物', note: 'D7、D9', query: '大名 福岡' },
        { name: '炉端とおでん 呼炉凪来 天神店', type: '餐廳', note: 'D7 晚餐', query: '呼炉凪来 天神店 福岡' },
        { name: '磯貝', type: '餐廳', note: 'D8 晚餐推薦選項之一', query: '磯貝 天神 福岡' },
        { name: '福岡塔', type: '景點', note: 'D9 傍晚觀景台看博多灣夕陽／夜景（營業至 22:00）', query: '福岡塔' },
        { name: 'MARK IS 福岡ももち', type: '購物／美食', note: 'D9 午餐與晚餐', query: 'MARK IS 福岡ももち' },
        { name: 'BOSS E・ZO FUKUOKA（teamLab）', type: '景點', note: 'D9 上午', query: 'BOSS E・ZO FUKUOKA' },
        { name: '西川展示場福岡', type: '預約體驗', note: 'D9 14:00 訂製枕頭諮詢', query: '西川 天神 福岡' },
        { name: '天神渡邊通屋台', type: '宵夜', note: 'D9 20:30（視情況）', query: '渡辺通 屋台 福岡' },
        { name: 'LaLaport 福岡', type: '購物／景點', note: 'D10（1:1 實物大 ν 鋼彈）', query: 'ららぽーと福岡' },
        { name: '博多阪急 B1', type: '超商／超市', note: '晚間採買（20:00 打烊）', query: '博多阪急 福岡' },
        { name: 'Sunny 駅南店', type: '超市', note: '24 小時營業，買甘王草莓', query: 'サニー 駅南店 福岡' }
      ]
    },
    {
      city: '太宰府',
      region: 'fukuoka',
      spots: [
        { name: '太宰府天滿宮', type: '景點', note: 'D8 上午（吃現烤梅枝餅）', query: '太宰府天滿宮 福岡' }
      ]
    }
  ]
};
