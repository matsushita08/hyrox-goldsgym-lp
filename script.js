const ruleDetails = {
  'skierg': {
    title: '01 SkiErg',
    subtitle: 'スキーエルゴ',
    specs: [
      ['距離', '1,000m'],
      ['女性', '---'],
      ['男性', '---'],
      ['WOMEN PRO', '---'],
      ['MEN PRO', '---']
    ],
    rules: [
      '動作中は両足を常にスキーエルゴのプラットフォーム上に置く。',
      'ダンパー（負荷）は設定を変更できます。',
      '1,000m終了したら挙手し、ジャッジ確認後にランニングへ進む。',
      'ミスの1度目は注意、2度目以降は15秒ペナルティ。'
    ]
  },
  'sled-push': {
    title: '02 Sled Push',
    subtitle: 'スレッドプッシュ',
    specs: [
      ['距離', '50m'],
      ['女性', '102kg'],
      ['男性', '152kg'],
      ['WOMEN PRO', '152kg'],
      ['MEN PRO', '202kg']
    ],
    rules: [
      '重量はスレッド本体重量（50kg）を含みます。',
      '指定されたレーンを使用し、12.5mを2往復して合計50m行う。',
      '折り返し時はスレッド全体がレーン端を完全に超えてから方向転換する。',
      'レーンを分ける白線にスレッドが触れないように進める。'
    ]
  },
  'sled-pull': {
    title: '03 Sled Pull',
    subtitle: 'スレッドプル',
    specs: [
      ['距離', '50m'],
      ['女性', '78kg'],
      ['男性', '103kg'],
      ['WOMEN PRO', '103kg'],
      ['MEN PRO', '153kg']
    ],
    rules: [
      '重量はスレッド本体重量（50kg）を含みます。',
      '指定されたレーンを使用し、12.5mを2往復して合計50m行う。',
      '動作中は立った状態を維持し、レーサーボックス内で行う。',
      'ロープも自分のレーン内に収める。'
    ]
  },
  'burpee': {
    title: '04 Burpee Broad Jump',
    subtitle: 'バーピーブロードジャンプ',
    specs: [
      ['距離', '80m'],
      ['女性', '---'],
      ['男性', '---'],
      ['WOMEN PRO', '---'],
      ['MEN PRO', '---']
    ],
    rules: [
      '最初のバーピーは胸が地面についた状態で開始する。',
      'ブロードジャンプの着地は常に両足を平行にする。',
      '2回目以降のバーピー開始時、両手はつま先から30cm以内に置く。',
      'ボトムポジションでは胸を地面につける。'
    ]
  },
  'rowing': {
    title: '05 Rowing',
    subtitle: 'ローイング',
    specs: [
      ['距離', '1,000m'],
      ['女性', '---'],
      ['男性', '---'],
      ['WOMEN PRO', '---'],
      ['MEN PRO', '---']
    ],
    rules: [
      '競技中は常に足をフットプレートの上に置く。',
      '一度マシンに座ったら、終わるまで降りない。',
      'ダンパー（負荷）は設定を変更できます。',
      '1,000m終了したら挙手し、ジャッジ確認後にランニングへ進む。'
    ]
  },
  'farmers-carry': {
    title: '06 Farmers Carry',
    subtitle: 'ファーマーズキャリー',
    specs: [
      ['距離', '200m'],
      ['女性', '16kg x2'],
      ['男性', '24kg x2'],
      ['WOMEN PRO', '24kg x2'],
      ['MEN PRO', '32kg x2']
    ],
    rules: [
      'ケトルベルは指定の場所から持ち出し、指定の場所へ戻した時点で終了。',
      '移動中は2つのケトルベルを両腕を伸ばした状態で持つ。',
      '置いて休む場合は必ず身体の両脇に置く。',
      '正しい場所・状態に戻せばペナルティにならない。'
    ]
  },
  'sandbag-lunges': {
    title: '07 Sandbag Lunges',
    subtitle: 'サンドバッグランジ',
    specs: [
      ['距離', '100m'],
      ['女性', '10kg'],
      ['男性', '20kg'],
      ['WOMEN PRO', '20kg'],
      ['MEN PRO', '30kg']
    ],
    rules: [
      'サンドバッグを指定の場所から持ち出し、指定の場所へ戻した時点で終了。',
      '最初のランジは両足をスタートライン後方に揃えて直立した状態から始める。',
      '後ろ膝は必ず床につける。',
      '休む際はサンドバッグを肩に乗せたまま直立姿勢で休む。'
    ]
  },
  'wall-balls': {
    title: '08 Wall Balls',
    subtitle: 'ウォールボール',
    specs: [
      ['回数', '100回'],
      ['女性', '4kg（2.70m）'],
      ['男性', '6kg（3.00m）'],
      ['WOMEN PRO', '6kg（2.70m）'],
      ['MEN PRO', '9kg（3.00m）']
    ],
    rules: [
      '直立姿勢でウォールボールを両手で持った姿勢から開始する。',
      'スクワットでしゃがみ、立ち上がりながらボールを投げる。',
      '指定ターゲットに当てるまでが1レップ。',
      'スクワットが浅い場合やターゲットに当たらない場合はカウントされない。'
    ]
  }
};

const STORES = [
  {
    id: 'hamamatsucho',
    pref: '東京都',
    keywords: 'はままつちょう 港区',
    name: '浜松町東京',
    area: 'tokyo',
    access: 'JR浜松町駅 北口より徒歩2分',
    gmapUrl: 'https://maps.google.com/?q=GOLD%27S+GYM+浜松町東京',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.816415206134!2d139.7586332!3d35.65689449999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188bcc73e93fff%3A0x441f9d8f52747d8e!2z44K044O844Or44OJ44K444OgIOa1nOadvueUuuadseS6rA!5e0!3m2!1sja!2sjp!4v1792740887213!5m2!1sja!2sjp"
  },
  {
    id: 'ginza',
    pref: '東京都',
    keywords: 'ぎんざ 中央区 ゆうらくちょう',
    name: '銀座東京',
    area: 'tokyo',
    access: '銀座一丁目駅 徒歩1分／有楽町駅 徒歩4分',
    gmapUrl: 'https://www.google.com/maps/search/?api=1&query=ゴールドジム銀座東京',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1620.55811122386!2d139.76594194999998!3d35.67414015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188be4ead83ce3%3A0xaf620a93e625be54!2z44K044O844Or44OJ44K444OgIOmKgOW6p-adseS6rA!5e0!3m2!1sja!2sjp!4v1792741145166!5m2!1sja!2sjp"
  },
  {
    id: 'harajuku-tokyo',
    pref: '東京都',
    keywords: 'はらじゅく とうきょう 渋谷区 めいじじんぐうまえ',
    name: '原宿東京',
    area: 'tokyo',
    access: '明治神宮前駅 徒歩1分／JR原宿駅 徒歩3分',
    gmapUrl: 'https://www.google.com/maps/search/?api=1&query=ゴールドジム原宿東京',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.332050753165!2d139.70768655!3d35.66882510000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188ca4fad50391%3A0x5a7ff931530f3c36!2z44K044O844Or44OJ44K444Og5Y6f5a6_5p2x5Lqs!5e0!3m2!1sja!2sjp!4v1792741150205!5m2!1sja!2sjp"
  },
  {
    id: 'harajuku-annex',
    pref: '東京都',
    keywords: 'はらじゅく あねっくす 渋谷区 めいじじんぐうまえ',
    name: '原宿ANNEX',
    area: 'tokyo',
    access: '明治神宮前駅・JR原宿駅より徒歩5分',
    gmapUrl: 'https://www.google.com/maps/place/ゴールドジム原宿ANNEX/@35.6706619,139.706727,17z',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.2574669453143!2d139.706727!3d35.67066189999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188ca359204d67%3A0xeef9655544633332!2z44K044O844Or44OJ44K444Og5Y6f5a6_QU5ORVg!5e0!3m2!1sja!2sjp!4v1792741153975!5m2!1sja!2sjp"
  },
  {
    id: 'toyocho',
    pref: '東京都',
    keywords: 'とうようちょう 江東区',
    name: '東陽町スーパーセンター',
    area: 'tokyo',
    access: '東京メトロ東西線 東陽町駅',
    gmapUrl: 'https://maps.google.com/?q=GOLD%27S+GYM+東陽町+東京都江東区',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.443173148025!2d139.8163314!3d35.6660883!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188854f37b28ef%3A0xe6487f3370ebaed!2z44K044O844Or44OJ44K444OgIOadsemZveeUuuOCueODvOODkeODvOOCu-ODs-OCv-ODvA!5e0!3m2!1sja!2sjp!4v1792741157834!5m2!1sja!2sjp"
  },
  {
    id: 'urayasu',
    alternateLabel: '代替設備で練習可',
    pref: '千葉県',
    keywords: 'うらやす',
    name: '浦安千葉',
    area: 'kanto',
    access: '東京メトロ東西線 浦安駅 徒歩1分',
    gmapUrl: 'https://maps.google.com/?q=GOLD%27S+GYM+浦安+千葉県浦安市',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.4471115070214!2d139.8938149!3d35.66599130000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188781b28a57a7%3A0x6dbf8b000d1eb568!2z44K044O844Or44OJ44K444OgIOa1puWuieWNg-iRiQ!5e0!3m2!1sja!2sjp!4v1792741161632!5m2!1sja!2sjp"
  },
  {
    id: 'makuhari',
    pref: '千葉県',
    keywords: 'まくはり かいひんまくはり 千葉市 美浜区',
    name: '幕張ベイパークアリーナ',
    area: 'kanto',
    access: 'JR京葉線 海浜幕張駅 北口 徒歩13分／バス「ZOZOPARK」停留所 徒歩3分',
    gmapUrl: 'https://maps.google.com/?q=GOLD%27S+GYM+幕張ベイパークアリーナ',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3242.251101346973!2d140.0498385!3d35.6461846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x602283f7b1a10e5d%3A0x2de05bff7b9a1b83!2z44K044O844Or44OJ44K444OgIOW5leW8teODmeOCpOODkeODvOOCr-OCouODquODvOODiuW6lw!5e0!3m2!1sja!2sjp!4v1792741169215!5m2!1sja!2sjp"
  },
  {
    id: 'chiba',
    alternateLabel: '代替設備で練習可',
    pref: '千葉県',
    keywords: 'ちばにゅーたうん 印西市',
    name: '千葉ニュータウン',
    area: 'kanto',
    access: '北総線 千葉ニュータウン中央駅 南口 徒歩1分',
    gmapUrl: 'https://www.google.com/maps/search/?api=1&query=Gold%27s%20Gym%20Chiba%20Newtown&query_place_id=ChIJ3_aF8dN9ImARRJ0d4VgiUS8',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3236.0462371405865!2d140.11714220000002!3d35.7987982!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60227dd3f185f6df%3A0x2f512258e11d9d44!2z44K044O844Or44OJ44K444OgIOWNg-iRieODi-ODpeODvOOCv-OCpuODsw!5e0!3m2!1sja!2sjp!4v1792741165429!5m2!1sja!2sjp"
  },
  {
    id: 'saitama',
    pref: '埼玉県',
    keywords: 'さいたましんとしん きたよの',
    name: 'さいたまスーパーアリーナ',
    area: 'kanto',
    access: 'さいたま新都心駅より徒歩3分、北与野駅より徒歩5分',
    gmapUrl: 'https://maps.google.com/?q=GOLD%27S+GYM+さいたまスーパーアリーナ',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3232.1461734519116!2d139.631707!3d35.8944355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6018c10ced0c1137%3A0x92b02b6cda0533ce!2z44K044O844Or44OJ44K444OgIOOBleOBhOOBn-OBvuOCueODvOODkeODvOOCouODquODvOODig!5e0!3m2!1sja!2sjp!4v1792741176834!5m2!1sja!2sjp"
  },
  {
    id: 'maebashi',
    pref: '群馬県',
    keywords: 'まえばし 新前橋',
    name: '前橋インター',
    area: 'kanto',
    access: '新前橋駅より徒歩20分・車5分',
    gmapUrl: 'https://maps.google.com/?q=GOLD%27S+GYM+前橋インター+群馬県高崎市中尾町44',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3212.4266104757144!2d139.0338974!3d36.374665300000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x601ef30c20c7e241%3A0x121c4a384ef8333b!2z44K044O844Or44OJ44K444Og5YmN5qmL44Kk44Oz44K_44O8!5e0!3m2!1sja!2sjp!4v1792741173012!5m2!1sja!2sjp"
  },
  {
    id: 'kashihara',
    pref: '奈良県',
    keywords: 'かしはら にのくち',
    name: '橿原奈良',
    area: 'kansai',
    access: '近鉄橿原線 新ノ口駅より徒歩約7分',
    gmapUrl: 'https://maps.google.com/?q=GOLD%27S+GYM+橿原奈良+奈良県橿原市十市町1222-1',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3286.956154764606!2d135.79658089999998!3d34.529338800000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60013381cb9a2ef5%3A0x903e9043547e0ddf!2z44K044O844Or44OJ44K444Og5qm_5Y6f5aWI6Imv!5e0!3m2!1sja!2sjp!4v1792741180759!5m2!1sja!2sjp"
  },
  {
    id: 'hakata',
    pref: '福岡県',
    keywords: 'はかた たけした 福岡市',
    "name": "コマーシャルモール博多",
    "area": "kyushu",
    "access": "JR竹下駅より徒歩18分／西鉄バス「東光寺北口」降車 徒歩2分",
    "gmapUrl": "https://www.google.com/maps/search/?api=1&query=%E3%82%B4%E3%83%BC%E3%83%AB%E3%83%89%E3%82%B8%E3%83%A0%E3%82%B3%E3%83%9E%E3%83%BC%E3%82%B7%E3%83%A3%E3%83%AB%E3%83%A2%E3%83%BC%E3%83%AB%E5%8D%9A%E5%A4%9A",
    "embedUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3324.100437686806!2d130.4361935!3d33.5767414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3541904c23f4a6e3%3A0x2be72f508adf3004!2z44K044O844Or44OJ44K444OgIOOCs-ODnuODvOOCt-ODo-ODq-ODouODvOODq-WNmuWkmg!5e0!3m2!1sja!2sjp!4v1792744737975!5m2!1sja!2sjp"
  },
  {
    id: 'hamamatsu',
    alternateLabel: '代替設備で練習可',
    pref: '静岡県',
    keywords: 'はままつ',
    "name": "浜松静岡",
    "area": "tokai",
    "access": "JR浜松駅より徒歩7分／静岡県浜松市中央区鍛冶町100-1 ZAZACITY浜松中央館 2F",
    "gmapUrl": "https://maps.app.goo.gl/UBzpN33vt66QjQ4q6",
    "embedUrl": "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3280.003605559749!2d137.730321!3d34.705089!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x601adf8486761175%3A0x99f2ee384c003bdd!2z44K044O844Or44OJ44K444Og5rWc5p2-6Z2Z5bKh!5e0!3m2!1sja!2sjp!4v1791264399589!5m2!1sja!2sjp"
  },
  {
    id: 'tsudanuma',
    pref: '千葉県',
    keywords: 'つだぬま 習志野市',
    "name": "津田沼千葉",
    "area": "kanto",
    "access": "京成津田沼駅より徒歩2分／千葉県習志野市津田沼5-12-4 NARASHINO CREST 地下1階",
    "gmapUrl": "https://www.google.com/maps/search/?api=1&query=%E3%82%B4%E3%83%BC%E3%83%AB%E3%83%89%E3%82%B8%E3%83%A0%E6%B4%A5%E7%94%B0%E6%B2%BC%E5%8D%83%E8%91%89",
    "embedUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.755961913465!2d140.02437849999998!3d35.6830105!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6022802c04f86bdd%3A0x28a304d5d2770da1!2z44K044O844Or44OJ44K444OgIOa0peeUsOayvOWNg-iRiQ!5e0!3m2!1sja!2sjp!4v1791266887266!5m2!1sja!2sjp"
  },
  {
    id: 'minamifunabashi',
    pref: '千葉県',
    keywords: 'みなみふなばし ふなばしけいばじょう ららぽーと',
    "name": "南船橋千葉",
    "area": "kanto",
    "access": "JR南船橋駅より徒歩約10分／京成船橋競馬場駅より徒歩約5分",
    "gmapUrl": "https://maps.app.goo.gl/jrv64QJYb6ewbApj6",
    "embedUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.571584852912!2d139.9938278!3d35.687549499999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60187fc12cb002bb:0x5dfafdab0d014319!2z44K044O844Or44OJ44K444OgIOWNl-iIueapi-WNg-iRiQ!5e0!3m2!1sja!2sjp!4v1791267059070!5m2!1sja!2sjp"
  },
  {
    id: 'motoyawata',
    pref: '千葉県',
    keywords: 'もとやわたえき けいせいやわたえき いちかわ パティオ Motoyawata Moto-Yawata ゴールドジム本八幡千葉店',
    name: '本八幡千葉',
    area: 'kanto',
    access: 'JR総武線 本八幡駅北口から徒歩30秒／都営新宿線 本八幡駅A2出口から徒歩1分／京成本線 京成八幡駅2番出口から徒歩4分',
    gmapUrl: 'https://maps.app.goo.gl/3kSgXwAW2aYHsXxh7',
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3239.199000555677!2d139.9275016!3d35.7213241!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x601886d068e7d66f%3A0xb94c09a2d4214ca1!2z44K044O844Or44OJ44K444OgIOacrOWFq-W5oeWNg-iRiQ!5e0!3m2!1sja!2sjp!4v1791266843407!5m2!1sja!2sjp',
    alternateLabel: '他メーカー・条件違い',
    conditions: 'HYROXの利用時間・予約・追加料金は店舗にご確認ください。'
  },
{
    id: 'totsuka',
    pref: '神奈川県',
    keywords: 'とつか 横浜市',
  "name": "戸塚神奈川",
  "area": "kanto",
  "access": "JR・市営地下鉄ブルーライン 戸塚駅より徒歩1分／JR地下改札から直結",
  "gmapUrl": "https://maps.app.goo.gl/SkBcdKYiKuV93JvH9",
  "embedUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3252.1528489537136!2d139.5347614!3d35.4014617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60185a84ebec6e17:0xbbe180d04a86b88c!2z44K044O844Or44OJ44K444OgIOaIuOWhmuelnuWliOW3nQ!5e0!3m2!1sja!2sjp!4v1791267466053!5m2!1sja!2sjp"
}
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const symbols = {
  clock: '<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2.5"/>',
  sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.6 4.6 6 6m12 12 1.4 1.4M19.4 4.6 18 6M6 18l-1.4 1.4"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 2v5m10-5v5M3 10h18M8 15h2m4 0h2"/>',
  ticket: '<path d="M2 5h20v4a3 3 0 0 0 0 6v4H2v-4a3 3 0 0 0 0-6V5Zm13 0v2m0 4v2m0 4v2"/>',
  search: '<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  weights: '<path d="m4 7 0 10M8 5v14M16 5v14M20 7v10M1 12h3m4 0h8m4 0h3"/>',
  bookmark: '<path d="M5.5 5A2 2 0 0 1 7.5 3h9a2 2 0 0 1 2 2v16L12 16.5 5.5 21Z"/>',
  play: '<circle cx="12" cy="12" r="10"/><path fill="currentColor" stroke="none" d="M10 7.6v8.8l6.8-4.4z"/>',
  menu: '<path d="M3 8h18M3 16h18"/>',
  list: '<path d="M9 5h12M9 12h12M9 19h12M3 5h.5M3 12h.5M3 19h.5"/>',
  map: '<path d="m2 5 7-2.5 6 2.5 7-2.5v16L15 21l-6-2.5L2 21zM9 3v15.5M15 5v16"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  external: '<path d="M6 18 18 6M6 6h12v12"/>',
  phone: '<path d="m3 4 4-1 3 5-2 3q2 3 5 5l3-2 5 3-1 4C12 22 2 12 3 4Z"/>',
  train: '<rect x="5" y="2" width="14" height="17" rx="4"/><path d="M5 11h14M12 3v8m-4 4h.3m7.5 0h.3M8 19l-2 3m10-3 2 3"/>',
  check: '<path d="m4 12 5 5 11-11"/>',
  alt: '<path d="M3 8h17l-4-4M21 16H4l4 4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.3"/>'
};
function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');
  svg.setAttribute('aria-hidden','true');
  svg.innerHTML = symbols[name];
  return svg;
}
function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text) node.textContent = text;
  return node;
}
$$('[data-icon]').forEach(node => node.replaceWith(icon(node.dataset.icon)));

const header = $('.site-header');
function updateHeader() {
  const show = window.scrollY > 32;
  if (!show && header.classList.contains('is-visible')) {
    setMenu(false);
    if (header.contains(document.activeElement)) document.activeElement.blur();
  }
  header.classList.toggle('is-visible', show);
}
window.addEventListener('scroll', updateHeader, {passive:true});
window.addEventListener('pageshow', updateHeader);
updateHeader();

const menu = $('.nav-toggle');
const nav = $('.header-nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded', open);
  nav.classList.toggle('is-open', open);
  menu.replaceChildren(icon(open ? 'close' : 'menu'));
}
menu.onclick = () => {
  const open = !nav.classList.contains('is-open');
  setMenu(open);
  if (open) $('a',nav).focus({preventScroll:true});
};
matchMedia('(min-width:901px)').addEventListener('change', () => setMenu(false));
document.addEventListener('click', event => {
  if (nav.classList.contains('is-open') && !event.composedPath().includes(menu)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    menu.focus();
  }
});
$('.site-header').addEventListener('focusout', event => {
  if (event.relatedTarget && !$('.site-header').contains(event.relatedTarget)) setMenu(false);
});
function toggleFaq(btn) {
  const open = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', !open);
  btn.nextElementSibling.hidden = open;
}
$$('.faq-a').forEach(answer => answer.hidden = true);

// Use the comparison table as the single source for store-specific equipment.
const exerciseKeys = Object.keys(ruleDetails);
const exercises = exerciseKeys.map((key, index) => ({
  key, ...ruleDetails[key], photo: $$('.equipment-heading img')[index].src
}));
// Keep the approved lunges photo on first paint, then follow the race order.
// Decode only the next slide; keep the last image underneath until the fade ends.
function setupRacePhotos() {
  const stage = $('.hero-photos');
  const toggle = $('.photo-toggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const originals = {
    skierg: ['skierg.webp', 500],
    'sled-push': ['sled-push.jpeg', 1600],
    'sled-pull': ['sled-pull.jpeg', 1600],
    burpee: ['burpee-broad-jump.jpg', 1472],
    rowing: ['rowing.jpeg', 1200],
    'farmers-carry': ['farmers-carry.jpeg', 1600],
    'sandbag-lunges': ['sandbag-lunges.jpeg', 1600],
    'wall-balls': ['wall-balls.jpeg', 1200]
  };
  const interval = 4000;
  const fade = 1050;
  let index = exerciseKeys.indexOf('sandbag-lunges');
  let current = $('img', stage);
  let paused = reduced.matches;
  let visible = true;
  let zoom;
  let incoming;
  let ready;

  function syncPlayback() {
    const label = paused ? '写真の自動切り替えを再生' : '写真の自動切り替えを一時停止';
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
    toggle.classList.toggle('is-paused', paused);
    const playing = !paused && visible && !document.hidden;
    for (const animation of [zoom, incoming]) {
      if (!animation || animation.playState === 'finished') continue;
      if (playing) animation.play();
      else animation.pause();
    }
    if (!playing) return;
    if (!zoom) startSlide();
    else if (ready && zoom.playState === 'finished') advance();
  }

  async function prepareNext() {
    for (let attempt = 0; attempt < exercises.length - 1; attempt++) {
      index = (index + 1) % exercises.length;
      const item = exercises[index];
      const next = new Image();
      next.className = 'hero-photo';
      next.dataset.exercise = item.key;
      next.alt = item.subtitle;
      next.fetchPriority = 'low';
      const [filename, width] = originals[item.key];
      const source = 'assets/hyrox-events/' + filename;
      if (width > 840) {
        next.sizes = '(max-width:740px) 840px, 100vw';
        next.srcset = `${item.photo} 840w, ${source} ${width}w`;
      }
      next.src = source;
      try {
        await next.decode();
      } catch {
        continue;
      }
      ready = next;
      if (zoom.playState === 'finished') syncPlayback();
      return;
    }
    // If every other image fails, retain the available one without a dead control.
    toggle.hidden = true;
  }

  function startSlide() {
    zoom = current.animate(
      [{ transform:'scale(1)' }, { transform:'scale(1.075)' }],
      { duration:interval, easing:'ease-out', fill:'forwards' }
    );
    zoom.onfinish = syncPlayback;
    prepareNext();
  }

  function advance() {
    const previous = current;
    current = ready;
    ready = null;
    stage.append(current);
    incoming = current.animate([{opacity:0}, {opacity:1}], {duration:fade, easing:'ease-in-out'});
    incoming.onfinish = () => previous.remove();
    startSlide();
  }

  toggle.hidden = false;
  toggle.onclick = () => { paused = !paused; syncPlayback(); };
  reduced.addEventListener('change', () => { paused = reduced.matches; syncPlayback(); });
  document.addEventListener('visibilitychange', syncPlayback);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }, { rootMargin: '-72px 0px 0px' }).observe(stage);
  syncPlayback();
}
setupRacePhotos();

const descriptions = [
  'スキーのように、両手でハンドルを上から下へ引きます。',
  '重りを載せたそりを前へ押します。',
  'ロープを手繰り寄せて、重いそりを引きます。',
  '床に胸をつけてから立ち上がり、両足で前に跳びます。',
  'ボートをこぐ動きで、マシンのハンドルを引きます。',
  '左右の手にケトルベルを一つずつ持ち、歩いて運びます。',
  '重りの入ったバッグを肩に担ぎ、左右交互に大きく踏み込みます。',
  'スクワットから立ち上がりながら、ボールを高い的に向けて投げます。'
];
function openRuleModal(key) {
  const i = exerciseKeys.indexOf(key);
  const item = exercises[i];
  $('#rule-photo').src = item.photo;
  $('#rule-modal-title').textContent = item.subtitle;
  $('#rule-modal-subtitle').textContent = descriptions[i];
  const specs = item.specs.filter(([,value]) => value !== '---');
  $('#rule-spec-grid').replaceChildren(...specs.map(([label, value]) => {
    const spec = el('div', 'rule-spec');
    spec.append(el('span', '', label), el('strong', '', value));
    return spec;
  }));
  $('#rule-modal-rules').replaceChildren(...item.rules.map(text => el('li', '', text)));
  $('#rule-modal').showModal();
  $('#rule-modal').scrollTop = 0;
}
function closeRuleModal() { $('#rule-modal').close(); }
function openLightbox(src, alt) {
  $('#lightbox-img').src = src;
  $('#lightbox-img').alt = alt;
  $('#lightbox').showModal();
}
function closeLightbox() { $('#lightbox').close(); }
$$('.race-flow-card').forEach((article, i) => {
  $('h4', article).textContent = exercises[i].subtitle;
  const image = $('img', article);
  image.onkeydown = event => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); image.click(); }
  };
});
$$('dialog').forEach(dialog => {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
});
$$('.watch').forEach(button => button.onclick = () => {
  $('#movie').showModal();
  $('#movie video').play().catch(() => {});
});
$('#movie .close').onclick = () => $('#movie').close();
$('#movie').onclose = () => $('#movie video').pause();
$('[data-store-condition-close]').onclick = () => $('#store-condition-dialog').close();
document.addEventListener('click', event => {
  if (event.target.closest('[data-store-condition="chiba"]')) $('#store-condition-dialog').showModal();
});

const search = $('#store-query');
const pref = $('#prefecture');
const workout = $('#workout');
const grid = $('.stores-grid');
const more = $('#more-stores');
const savedToggle = $('.saved-toggle');
const sheet = $('#selected-store');
const normalize = s => s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0)-96));
const saveKey = 'gg-hyrox.saved.v1';
let saved = new Set();
try {
  const ids = JSON.parse(localStorage.getItem(saveKey) || '[]');
  saved = new Set(ids.filter(id => STORES.some(store => store.id === id)));
} catch { /* Private browsing can disable storage. Keep session-only saves. */ }
let savedOnly = false;
let mapVisible = false;
let mapId;
let limit = 3;
let matches = [];
const storeById = id => STORES.find(store => store.id === id);
const prefs = new Set(STORES.map(store => store.pref));
prefs.forEach(name => pref.add(new Option(name, name)));
exercises.forEach(({subtitle, key}) => workout.add(new Option(subtitle, key)));

// Store membership pages are the source for all prices (tax included).
// Show a regular single-store plan where available, otherwise name the area plan.
const full = (yen, note = '全営業時間') => ['フルタイム', yen, note];
const kantoFull = ['フルタイム', 14300, '関東エリア会員', '全営業時間'];
const day = (yen, days = '月〜土・祝', start = '開店') => ['デイタイム', yen, days, start + '〜18:00'];
const weekend = yen => ['ウィークエンド', yen, '土・日・祝', '全営業時間'];
const visitor = (yen, proof = '要身分証明書') => ['ビジター', yen, '1回5時間まで', proof];
const harajukuDay = ['デイタイム', 12100, '新規の方限定', '月〜土 7:00〜18:00'];
const regular = [full(11550), day(9900), weekend(8250), visitor(3080)];
const membership = {
  hamamatsucho: ['hamamatsucho-tokyo', [
    full(11550), day(9900, '月〜土・祝', '7:00'),
    ['BIZFIT', 12100, '月〜金・先着50名', '7:00〜10:00 / 18:00〜21:00'], visitor(3960)
  ]],
  ginza: ['ginza-tokyo', [
    kantoFull, ['BIZFIT A', 14850, '平日・銀座2店舗', '7:00〜10:00 / 18:00〜21:00'],
    ['BIZFIT B', 14850, '平日・銀座2店舗', '10:00〜13:00 / 22:00〜翌1:00'], visitor(3960)
  ]],
  'harajuku-tokyo': ['harajuku-tokyo', [
    kantoFull, harajukuDay, ['BIZFIT A', 14850, '平日・先着50名', '7:00〜10:00 / 18:00〜21:00'], visitor(3960)
  ]],
  'harajuku-annex': ['harajuku-annex-tokyo', [
    kantoFull, harajukuDay, ['BIZFIT A', 14850, '平日・先着50名', '7:00〜10:00 / 18:00〜21:00'], visitor(3960)
  ]],
  toyocho: ['toyocho-super-center', [full(11550), day(9900, '月〜土', '7:00'), weekend(8250), visitor(3080)]],
  urayasu: ['urayasu-chiba', [full(11550), day(9900, '月〜土', '7:00'), weekend(8250), visitor(3080, '要現住所記載の身分証明書')]],
  chiba: ['chiba-newtown', [full(10670), day(9350), weekend(8250), visitor(2750)]],
  makuhari: ['makuhari-baypark-arena', [full(11550), day(9900, '月〜土'), weekend(8250), visitor(3080)]],
  maebashi: ['maebashi-inter', [full(10450), day(8250), weekend(6820), visitor(2860)]],
  saitama: ['saitama-super-arena', regular],
  hamamatsu: ['hamamatsu-sizuoka', [
    full(9900, '日曜21時〜月曜7時は休館'), day(8800, '月〜土', '7:00'), weekend(8250), visitor(2750)
  ]],
  kashihara: ['kashihara-nara', [
    full(9900), day(8250, '月〜土・祝', '7:00'), ['ホリディ', 7700, '土・日・祝のみ'], visitor(2750)
  ]],
  hakata: ['commercial-mall-hakata', [full(10670), day(8800, '月〜土・祝', '7:00'), weekend(7700), visitor(2860)]],
  tsudanuma: ['tsudanuma-chiba', [full(11550), day(9900, '月〜土'), weekend(8250), visitor(3080)]],
  minamifunabashi: ['minamifunabashi-chiba', regular],
  motoyawata: ['motoyawata-chiba', [full(11550), day(9900, '月〜土・祝', '7:00'), weekend(8250), visitor(3080)]],
  totsuka: ['totsuka-kanagawa', [full(11660), day(9900), weekend(8250), visitor(3080)]]
};

function showStore(id) {
  const {name} = storeById(id);
  const [slug, plans] = membership[id];
  $('#pricing-store-select').value = id;
  // Three membership pages state a monthly unit alongside a five-hour visitor pass.
  const checkUnit = ['ginza', 'hamamatsu', 'kashihara'].includes(id);
  const list = el('ul', 'plans');
  list.setAttribute('aria-label', name + 'の通常施設利用料金（税込）');
  for (const [label, yen, ...conditions] of plans) {
    const item = el('li', 'plan');
    const isVisit = label === 'ビジター';
    const symbol = isVisit ? 'ticket' : label === 'フルタイム' ? 'clock' :
      label === 'ウィークエンド' || label === 'ホリディ' ? 'calendar' : 'sun';
    const price = el('p', 'plan-price');
    const unit = isVisit ? (checkUnit ? '円' : '円 / 回') : '円 / 月';
    price.append(el('strong', '', yen.toLocaleString('ja-JP')), unit);
    const note = el('p','plan-note');
    for (const line of conditions) {
      if (line.includes(' / ')) {
        for (const times of line.split(' / ')) note.append(el('span', 'hours', times));
      } else note.append(el('span', '', line));
    }
    item.append(icon(symbol), el('h3','',label), price, note);
    list.append(item);
  }
  const link = el('a', '', name + 'の公式料金・入会条件を見る');
  link.href = 'https://www.goldsgym.jp/shop/' + slug + '/membership/';
  link.target = '_blank';
  link.rel = 'noopener';
  link.append(icon('external'));
  $('#monthly').replaceChildren(list);
  if (checkUnit) {
    $('#monthly').append(el('p', 'pricing-caution', 'ビジター料金は公式ページで月額と1回利用の記載が混在しています。料金の単位は店舗にご確認ください。'));
  }
  $('#monthly').append(link);
}

function updateSaved() {
  const count = $('b', savedToggle);
  count.textContent = saved.size;
  count.hidden = !saved.size;
  savedToggle.setAttribute('aria-label', '保存した店舗 ' + saved.size + '件');
  savedToggle.setAttribute('aria-pressed', savedOnly);
  for (const {id, name, save} of STORES) {
    save.setAttribute('aria-pressed', saved.has(id));
    save.setAttribute('aria-label', name + (saved.has(id) ? 'の保存を解除' : 'を保存'));
    save.title = save.getAttribute('aria-label');
  }
}
function practiceGroups(store) {
  return [['same', '本番と同じ器具'], ['space', '実施スペース有'], ['space-limited', '実施スペース有（条件あり）'], ['pending', store.alternateLabel || '代替設備で練習']];
}
function describeEquipment(store) {
  const practice = el('div', 'practice');
  for (const [status, label] of practiceGroups(store)) {
    const group = exercises.filter((_, i) => store.status[i] === status);
    if (!group.length) continue;
    const title = el('h4', status, label);
    title.prepend(icon(['same','space'].includes(status) ? 'check' : 'alt'));
    const names = el('p', 'event-names');
    group.forEach(item => names.append(el('span', '', item.subtitle)));
    practice.append(title, names);
  }
  return practice;
}
function prepareStore(store) {
  const {id, name} = store;
  const card = store.card = $('.store-card[data-store-id="' + id + '"]');
  store.row = $('.equipment-table tr[data-store-id="' + id + '"]');
  store.status = $$('td', store.row).map(td => td.dataset.space || td.dataset.status);
  store.searchText = normalize([name, store.pref, store.keywords, store.access, $('.store-addr', card).textContent].join(' '));
  grid.append(card);
  const rowLink = el('button', 'table-store', name);
  rowLink.onclick = () => openEquipment(store, true);
  $('th', store.row).replaceChildren(rowLink);
  const image = $('.store-img', card);
  image.loading = 'lazy';
  const save = store.save = el('button', 'save');
  save.append(icon('bookmark'));
  save.onclick = () => {
    if (saved.has(id)) saved.delete(id); else saved.add(id);
    try { localStorage.setItem(saveKey, JSON.stringify([...saved])); } catch {}
    updateSaved();
    if (savedOnly) {
      renderResults();
      (matches[0]?.save || $('[data-store-reset]')).focus({preventScroll:true});
    }
  };
  const picture = el('div', 'store-picture');
  card.prepend(picture);
  picture.append(image, el('span', 'pref-tag', store.pref), save);
  const nearest = $('.store-nearest', card);
  nearest.prepend(icon('train'));
  const primary = $('.store-primary', card);
  primary.setAttribute('aria-haspopup', 'dialog');
  primary.onclick = event => { event.preventDefault(); openEquipment(store); };
  const condition = el('p', 'conditions', store.conditions || 'スクール・イベント時は利用制限があります。利用時間や予約、追加料金は店舗へご確認ください。');
  condition.prepend(el('strong','','利用条件　'));
  const slot = $('.store-condition-slot, .erg-info', card);
  const time = $('.store-links a[href*="/news/"]', card);
  if (time) { time.className = 'store-condition-link'; primary.before(time); }
  (slot || time || primary).before(describeEquipment(store), condition);
  const actions = el('div', 'contact-options');
  const phone = $('.store-phone', card);
  store.phone = phone.textContent.replace(/^TEL\s*/, '');
  phone.replaceChildren(icon('phone'), 'HYROXの利用を電話で相談', el('span','phone-number',store.phone));
  phone.title = store.phone;
  actions.append(phone);
  const trial = $('a[href*="/kengaku/"]', card);
  if (trial) {
    const title = el('strong', '', trial.firstChild.textContent);
    title.append(icon('external'));
    trial.firstChild.replaceWith(title);
    actions.append(trial);
  }
  primary.after(actions);
}

function renderResults() {
  const terms = normalize(search.value).trim().split(/\s+/);
  const index = exerciseKeys.indexOf(workout.value);
  matches = STORES.filter(store =>
    (!savedOnly || saved.has(store.id)) &&
    (!pref.value || pref.value === store.pref) &&
    terms.every(term => store.searchText.includes(term)) &&
    (index < 0 || ['same', 'pending', 'space', 'space-limited'].includes(store.status[index]))
  );
  const count = matches.length;
  const active = !!(savedOnly || pref.value || workout.value || search.value);
  const results = $('#store-results');
  results.textContent = (savedOnly ? '保存済み ' : '') + count + '店舗';
  if (index >= 0) results.append(el('span', '', exercises[index].subtitle + '（代替設備・条件違いを含む）'));
  $('#store-filter-reset').hidden = !active;
  $('#store-empty').hidden = !!count;
  const noSaves = savedOnly && !saved.size;
  $('#store-empty h3').textContent = noSaves ? '保存した店舗はありません' : '該当する店舗がありません';
  $('#store-empty p').textContent = noSaves ? '店舗写真の右上にあるしおりを押すと、ここから見返せます。' : '検索する言葉や絞り込み条件を変えてみてください。';
  grid.hidden = mapVisible || !count;
  grid.classList.toggle('single', count === 1);
  for (const store of STORES) {
    const position = matches.indexOf(store);
    store.card.hidden = position < 0 || position >= limit;
  }
  more.hidden = mapVisible || count <= limit;
  if (!more.hidden) more.replaceChildren('ほかの店舗を見る（残り' + (count - limit) + '店舗）', icon('down'));
  $('#access-map').hidden = !mapVisible || !count;
  $$('[data-view]').forEach(b => b.setAttribute('aria-pressed', (b.dataset.view === 'map') === mapVisible));
  if (mapVisible && count) renderMap();
  if (count === 1 && !mapVisible) showStore(matches[0].id);
}
function resetFilters() {
  search.value = pref.value = workout.value = '';
  savedOnly = false;
  updateSaved();
  filter();
}
function filter() { limit = 3; renderResults(); }
[search, pref, workout].forEach(control => control.addEventListener('input', filter));
search.onkeydown = e => { if (e.key === 'Enter') search.blur(); };
$('#store-filter-reset').onclick = resetFilters;
$('[data-store-reset]').onclick = () => { resetFilters(); $('#stores').scrollIntoView(); };
more.onclick = () => {
  const next = matches[limit];
  limit = matches.length;
  renderResults();
  if (next) {
    next.save.focus({preventScroll:true});
    next.card.scrollIntoView({block:'start'});
  }
};
savedToggle.onclick = () => {
  const on = !savedOnly;
  search.value = pref.value = workout.value = '';
  savedOnly = on;
  mapVisible = false;
  updateSaved();
  filter();
  $('#stores').scrollIntoView();
};
$$('[data-view]').forEach(button => button.onclick = () => {
  mapVisible = button.dataset.view === 'map';
  renderResults();
});
function renderMap() {
  if (!matches.some(store => store.id === mapId)) mapId = matches[0].id;
  const holder = $('#map-store-buttons');
  holder.replaceChildren(...matches.map(store => {
    const button = el('button', '', store.name);
    button.dataset.storeId = store.id;
    button.onclick = () => selectMap(store);
    return button;
  }));
  selectMap(storeById(mapId));
  holder.scrollTop = $('button[aria-pressed="true"]', holder).offsetTop;
}
function selectMap(store) {
  mapId = store.id;
  $$('#map-store-buttons button').forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.storeId === mapId));
  $('#map-selected-name').textContent = store.name;
  $('#map-selected-access').textContent = store.access;
  $('#map-external-link').href = store.gmapUrl;
  $('#hyrox-store-map').title = store.name + 'の地図';
  if ($('#hyrox-store-map').getAttribute('src') !== store.embedUrl) $('#hyrox-store-map').src = store.embedUrl;
  $('#map-equipment').onclick = () => openEquipment(store);
  showStore(mapId);
}
function openStoreMap(id) {
  mapId = id;
  mapVisible = true;
  renderResults();
  $('#stores').scrollIntoView();
}

function highlightRow(id) {
  for (const store of STORES) store.row.classList.toggle('is-selected', store.id === id);
}
function setEquipmentArea(area, id) {
  const body = $('.equipment-table tbody');
  // Pin the requested store above the regional results. Restore the usual order on tab changes.
  body.append(...STORES.map(store => store.row));
  if (id) body.prepend(storeById(id).row);
  highlightRow(id);
  let count = 0;
  for (const store of STORES) {
    store.row.hidden = area !== 'all' && store.area !== area;
    if (!store.row.hidden) count++;
  }
  const wrap = $('#equipment-table-wrap');
  wrap.scrollTo({left:0, top:0, behavior:'instant'});
  for (const button of $$('[data-equipment-area]')) {
    const active = button.dataset.equipmentArea === area;
    button.setAttribute('aria-pressed', active);
    if (active) $('#equipment-area-status').textContent = button.textContent + '　' + count + '店舗';
  }
}
$$('[data-equipment-area]').forEach(button => button.onclick = () => setEquipmentArea(button.dataset.equipmentArea));
function openEquipment(store, fromTable = false) {
  const {card, name, id, status} = store;
  showStore(id);
  mapId = id;
  if (fromTable) highlightRow(id);
  else setEquipmentArea(store.area, id);
  $('#sheet-name').textContent = name;
  const groups = $('#exercise-groups');
  groups.replaceChildren();
  for (const [type, label] of [...practiceGroups(store), ['soon',store.id === 'hamamatsu' ? 'COMING SOON（導入予定）' : '導入予定'], ['none','実施不可']]) {
    const items = exercises.filter((_, index) => status[index] === type);
    if (!items.length) continue;
    const group = el('section', 'exercise-group ' + type);
    const heading = el('h3','',label);
    heading.append(el('span','',items.length + '種目'));
    group.append(heading);
    if (type === 'none' || type === 'soon') {
      group.append(el('p','',items.map(item => item.subtitle).join('、')));
    } else {
      for (const item of items) {
        const button = el('button','exercise');
        const img = el('img');
        img.alt = '';
        img.src = item.photo;
        button.append(img, item.subtitle, icon('right'));
        button.onclick = () => openRuleModal(item.key);
        group.append(button);
      }
    }
    groups.append(group);
  }
  const info = $('#sheet-info');
  info.replaceChildren();
  for (const entry of $$('.conditions, .erg-info, .store-state, .store-critical, .store-condition-link', card)) {
    info.append(entry.cloneNode(true));
  }
  const compare = el('button','compare','ほかの店舗と設備を比較');
  compare.append(icon('right'));
  compare.onclick = () => {
    sheet.close();
    if (fromTable) setEquipmentArea($('[data-equipment-area][aria-pressed=true]').dataset.equipmentArea, id);
    $('#equipment-area-status').scrollIntoView({block:'start'});
    $('.table-store', store.row).focus({preventScroll:true});
  };
  const fees = el('button','compare','通常ジムの料金を見る');
  fees.append(icon('right'));
  fees.onclick = () => {
    sheet.close();
    showStore(id);
    $('#pricing').scrollIntoView();
    $('#pricing h2').focus({preventScroll:true});
  };
  info.append(compare, fees);
  const contact = $('.contact-options', card).cloneNode(true);
  const phone = $('.store-phone', contact);
  phone.replaceChildren(icon('phone'), 'HYROXの利用を相談', el('span','',store.phone));
  $('.sheet-foot').replaceChildren(contact);
  sheet.showModal();
  $('.sheet-scroll').scrollTop = 0;
}
$('#equipment-return').onclick = () => sheet.close();
STORES.forEach(prepareStore);
const initialStore = storeById(new URLSearchParams(location.search).get('store'));
if (initialStore) search.value = initialStore.name;
updateSaved();
renderResults();
setEquipmentArea('tokyo');
showStore($('#pricing-store-select').value);
