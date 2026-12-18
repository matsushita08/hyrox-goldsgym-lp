// Native anchors and browser scroll restoration preserve the visitor's place.
// header scroll effect
window.addEventListener('scroll', () => {
  document.getElementById('site-header').classList.toggle('scrolled', window.scrollY > 40);
});

function smoothTo(id) {
  const el = document.getElementById(id);
  if (el) { el.tabIndex = -1; el.focus({ preventScroll: true }); el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); history.replaceState(null, '', '#' + id); }
}


function showStore(storeId) {
  const card = document.querySelector(`.store-card[data-store-id="${storeId}"]`);
  const link = card.querySelector('.store-links a[href*="/shop/"]:not([href*="/news/"])').cloneNode(false);
  const name = card.querySelector('h3 span').textContent;
  const price = card.dataset.monthly;
  link.textContent = name + 'の公式料金・入会条件を見る ↗';
  document.querySelector('#pricing-store-select').value = storeId;
  const summary = document.createElement('p');
  summary.textContent = price ? name + '　フルタイム 月額' + price + '円（税込）' : '最新の月会費は公式サイトでご確認ください。';
  document.querySelector('#monthly').replaceChildren(summary, link);
}

function syncRaceFlowMobileState() {
  const raceMap = document.querySelector('.race-map');
  if (!raceMap) return;
  if (window.matchMedia('(max-width: 768px)').matches) {
    raceMap.removeAttribute('open');
  } else {
    raceMap.setAttribute('open', '');
  }
}

window.addEventListener('DOMContentLoaded', () => {
  syncRaceFlowMobileState();
  const raceFlowQuery = window.matchMedia('(max-width: 768px)');
  raceFlowQuery.addEventListener('change', syncRaceFlowMobileState);
});

function toggleFaq(btn) {
  btn.classList.toggle('open');
  btn.setAttribute('aria-expanded', String(btn.classList.contains('open')));
  const answer = btn.nextElementSibling;
  answer.classList.toggle('open');
}

function openLightbox(src, alt) {
  const lightbox = document.getElementById('lightbox');
  const image = document.getElementById('lightbox-img');
  image.src = src;
  image.alt = alt || '';
  lightbox.classList.add('open');
  if (!lightbox.open) lightbox.showModal();
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  const image = document.getElementById('lightbox-img');
  lightbox.classList.remove('open');
  if (lightbox.open) lightbox.close();
  image.src = '';
  image.alt = '';
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeLightbox();
    closeRuleModal();
  }
});

const raceMap = document.querySelector('.race-map');
if (raceMap) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  observer.observe(raceMap);
}

const ruleDetails = {
  'skierg': {
    title: '01 SkiErg',
    subtitle: 'スキーエルゴ',
    image: 'assets/rules/pop/skierg.png',
    pop: 'assets/rules/pop/skierg.png',
    page: 1,
    pdf: 'assets/rules/events/01-skierg.pdf',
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
    image: 'assets/rules/pop/sled-push.png',
    pop: 'assets/rules/pop/sled-push.png',
    page: 2,
    pdf: 'assets/rules/events/02-sled-push.pdf',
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
    image: 'assets/rules/pop/sled-pull.png',
    pop: 'assets/rules/pop/sled-pull.png',
    page: 3,
    pdf: 'assets/rules/events/03-sled-pull.pdf',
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
    image: 'assets/rules/pop/burpee.png',
    pop: 'assets/rules/pop/burpee.png',
    page: 4,
    pdf: 'assets/rules/events/04-burpee-broad-jump.pdf',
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
    image: 'assets/rules/pop/rowing.png',
    pop: 'assets/rules/pop/rowing.png',
    page: 5,
    pdf: 'assets/rules/events/05-rowing.pdf',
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
    image: 'assets/rules/pop/farmers-carry.png',
    pop: 'assets/rules/pop/farmers-carry.png',
    page: 6,
    pdf: 'assets/rules/events/06-farmers-carry.pdf',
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
    image: 'assets/rules/pop/sandbag-lunges.png',
    pop: 'assets/rules/pop/sandbag-lunges.png',
    page: 7,
    pdf: 'assets/rules/events/07-sandbag-lunges.pdf',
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
    image: 'assets/rules/pop/wall-balls.png',
    pop: 'assets/rules/pop/wall-balls.png',
    page: 8,
    pdf: 'assets/rules/events/08-wall-balls.pdf',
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

function openRuleModal(ruleId) {
  const detail = ruleDetails[ruleId];
  if (!detail) return;

  document.getElementById('rule-modal-title').textContent = detail.title;
  document.getElementById('rule-modal-subtitle').textContent = detail.subtitle;

  const specGrid = document.getElementById('rule-spec-grid');
  specGrid.innerHTML = detail.specs.map(([label, value]) => `
    <div class="rule-spec">
      <span>${label}</span>
      <strong>${value}</strong>
    </div>
  `).join('');

  const rulesList = document.getElementById('rule-modal-rules');
  rulesList.innerHTML = detail.rules.map(rule => `<li>${rule}</li>`).join('');

  const modal = document.getElementById('rule-modal');
  modal.classList.add('open');
  if (!modal.open) modal.showModal();
  document.body.style.overflow = 'hidden';
}

function closeRuleModal() {
  const modal = document.getElementById('rule-modal');
  if (!modal) return;
  modal.classList.remove('open');
  if (modal.open) modal.close();
  document.body.style.overflow = '';
}

const officialStoreOrder = [
  '浜松町東京',
  '銀座東京',
  '原宿東京',
  '原宿ANNEX',
  '東陽町スーパーセンター',
  '浦安千葉',
  '千葉ニュータウン',
  '幕張ベイパークアリーナ',
  '前橋インター',
  'さいたまスーパーアリーナ',
  '浜松静岡',
  '橿原奈良',
  'コマーシャルモール博多',
  '津田沼千葉'
];

const STORES = [
  {
    id: 'hamamatsucho',
    name: '浜松町東京',
    area: 'tokyo',
    lat: 35.6571,
    lng: 139.7560,
    access: 'JR浜松町駅 北口より徒歩2分',
    gmapUrl: 'https://maps.google.com/?q=GOLD%27S+GYM+浜松町東京',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.816415206134!2d139.7586332!3d35.65689449999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188bcc73e93fff%3A0x441f9d8f52747d8e!2z44K044O844Or44OJ44K444OgIOa1nOadvueUuuadseS6rA!5e0!3m2!1sja!2sjp!4v1792740887213!5m2!1sja!2sjp"
  },
  {
    id: 'ginza',
    name: '銀座東京',
    area: 'tokyo',
    lat: 35.6747,
    lng: 139.7668,
    access: '銀座一丁目駅 徒歩1分／有楽町駅 徒歩4分',
    gmapUrl: 'https://www.google.com/maps/search/?api=1&query=ゴールドジム銀座東京',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1620.55811122386!2d139.76594194999998!3d35.67414015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188be4ead83ce3%3A0xaf620a93e625be54!2z44K044O844Or44OJ44K444OgIOmKgOW6p-adseS6rA!5e0!3m2!1sja!2sjp!4v1792741145166!5m2!1sja!2sjp"
  },
  {
    id: 'harajuku-tokyo',
    name: '原宿東京',
    area: 'tokyo',
    lat: 35.6686494,
    lng: 139.7044101,
    access: '明治神宮前駅 徒歩1分／JR原宿駅 徒歩3分',
    gmapUrl: 'https://www.google.com/maps/search/?api=1&query=ゴールドジム原宿東京',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.332050753165!2d139.70768655!3d35.66882510000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188ca4fad50391%3A0x5a7ff931530f3c36!2z44K044O844Or44OJ44K444Og5Y6f5a6_5p2x5Lqs!5e0!3m2!1sja!2sjp!4v1792741150205!5m2!1sja!2sjp"
  },
  {
    id: 'harajuku-annex',
    name: '原宿ANNEX',
    area: 'tokyo',
    lat: 35.6706619,
    lng: 139.706727,
    access: '明治神宮前駅・JR原宿駅より徒歩5分',
    gmapUrl: 'https://www.google.com/maps/place/ゴールドジム原宿ANNEX/@35.6706619,139.706727,17z',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.2574669453143!2d139.706727!3d35.67066189999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188ca359204d67%3A0xeef9655544633332!2z44K044O844Or44OJ44K444Og5Y6f5a6_QU5ORVg!5e0!3m2!1sja!2sjp!4v1792741153975!5m2!1sja!2sjp"
  },
  {
    id: 'toyocho',
    name: '東陽町スーパーセンター',
    area: 'tokyo',
    lat: 35.6693,
    lng: 139.8174,
    access: '東京メトロ東西線 東陽町駅',
    gmapUrl: 'https://maps.google.com/?q=GOLD%27S+GYM+東陽町+東京都江東区',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.443173148025!2d139.8163314!3d35.6660883!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188854f37b28ef%3A0xe6487f3370ebaed!2z44K044O844Or44OJ44K444OgIOadsemZveeUuuOCueODvOODkeODvOOCu-ODs-OCv-ODvA!5e0!3m2!1sja!2sjp!4v1792741157834!5m2!1sja!2sjp"
  },
  {
    id: 'urayasu',
    name: '浦安千葉',
    area: 'kanto',
    lat: 35.6657,
    lng: 139.8930,
    access: '東京メトロ東西線 浦安駅 徒歩1分',
    gmapUrl: 'https://maps.google.com/?q=GOLD%27S+GYM+浦安+千葉県浦安市',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.4471115070214!2d139.8938149!3d35.66599130000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188781b28a57a7%3A0x6dbf8b000d1eb568!2z44K044O844Or44OJ44K444OgIOa1puWuieWNg-iRiQ!5e0!3m2!1sja!2sjp!4v1792741161632!5m2!1sja!2sjp"
  },
  {
    id: 'makuhari',
    name: '幕張ベイパークアリーナ',
    area: 'kanto',
    lat: 35.6497,
    lng: 140.0417,
    access: 'JR京葉線 海浜幕張駅 北口 徒歩13分／バス「ZOZOPARK」停留所 徒歩3分',
    gmapUrl: 'https://maps.google.com/?q=GOLD%27S+GYM+幕張ベイパークアリーナ',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3242.251101346973!2d140.0498385!3d35.6461846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x602283f7b1a10e5d%3A0x2de05bff7b9a1b83!2z44K044O844Or44OJ44K444OgIOW5leW8teODmeOCpOODkeODvOOCr-OCouODquODvOODiuW6lw!5e0!3m2!1sja!2sjp!4v1792741169215!5m2!1sja!2sjp"
  },
  {
    id: 'chiba',
    name: '千葉ニュータウン',
    area: 'kanto',
    lat: 35.8005,
    lng: 140.1144,
    access: '北総線 千葉ニュータウン中央駅 南口 徒歩1分',
    gmapUrl: 'https://www.google.com/maps/search/?api=1&query=Gold%27s%20Gym%20Chiba%20Newtown&query_place_id=ChIJ3_aF8dN9ImARRJ0d4VgiUS8',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3236.0462371405865!2d140.11714220000002!3d35.7987982!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60227dd3f185f6df%3A0x2f512258e11d9d44!2z44K044O844Or44OJ44K444OgIOWNg-iRieODi-ODpeODvOOCv-OCpuODsw!5e0!3m2!1sja!2sjp!4v1792741165429!5m2!1sja!2sjp"
  },
  {
    id: 'saitama',
    name: 'さいたまスーパーアリーナ',
    area: 'kanto',
    lat: 35.8948,
    lng: 139.6315,
    access: 'さいたま新都心駅より徒歩3分、北与野駅より徒歩5分',
    gmapUrl: 'https://maps.google.com/?q=GOLD%27S+GYM+さいたまスーパーアリーナ',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3232.1461734519116!2d139.631707!3d35.8944355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6018c10ced0c1137%3A0x92b02b6cda0533ce!2z44K044O844Or44OJ44K444OgIOOBleOBhOOBn-OBvuOCueODvOODkeODvOOCouODquODvOODig!5e0!3m2!1sja!2sjp!4v1792741176834!5m2!1sja!2sjp"
  },
  {
    id: 'maebashi',
    name: '前橋インター',
    area: 'kanto',
    lat: 36.3816,
    lng: 139.0220,
    access: '新前橋駅より徒歩20分・車5分',
    gmapUrl: 'https://maps.google.com/?q=GOLD%27S+GYM+前橋インター+群馬県高崎市中尾町44',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3212.4266104757144!2d139.0338974!3d36.374665300000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x601ef30c20c7e241%3A0x121c4a384ef8333b!2z44K044O844Or44OJ44K444Og5YmN5qmL44Kk44Oz44K_44O8!5e0!3m2!1sja!2sjp!4v1792741173012!5m2!1sja!2sjp"
  },
  {
    id: 'kashihara',
    name: '橿原奈良',
    area: 'kansai',
    lat: 34.5293036,
    lng: 135.7965698,
    access: '近鉄橿原線 新ノ口駅より徒歩約7分',
    gmapUrl: 'https://maps.google.com/?q=GOLD%27S+GYM+橿原奈良+奈良県橿原市十市町1222-1',
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3286.956154764606!2d135.79658089999998!3d34.529338800000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60013381cb9a2ef5%3A0x903e9043547e0ddf!2z44K044O844Or44OJ44K444Og5qm_5Y6f5aWI6Imv!5e0!3m2!1sja!2sjp!4v1792741180759!5m2!1sja!2sjp"
  },
  {
    "id": "hakata",
    "name": "コマーシャルモール博多",
    "area": "kyushu",
    "access": "JR竹下駅より徒歩18分／西鉄バス「東光寺北口」降車 徒歩2分",
    "gmapUrl": "https://www.google.com/maps/search/?api=1&query=%E3%82%B4%E3%83%BC%E3%83%AB%E3%83%89%E3%82%B8%E3%83%A0%E3%82%B3%E3%83%9E%E3%83%BC%E3%82%B7%E3%83%A3%E3%83%AB%E3%83%A2%E3%83%BC%E3%83%AB%E5%8D%9A%E5%A4%9A",
    "embedUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3324.100437686806!2d130.4361935!3d33.5767414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3541904c23f4a6e3%3A0x2be72f508adf3004!2z44K044O844Or44OJ44K444OgIOOCs-ODnuODvOOCt-ODo-ODq-ODouODvOODq-WNmuWkmg!5e0!3m2!1sja!2sjp!4v1792744737975!5m2!1sja!2sjp"
  },
  {
    "id": "hamamatsu",
    "name": "浜松静岡",
    "area": "tokai",
    "lat": 34.705089,
    "lng": 137.730321,
    "access": "JR浜松駅より徒歩7分／静岡県浜松市中央区鍛冶町100-1 ZAZACITY浜松中央館 2F",
    "gmapUrl": "https://maps.app.goo.gl/UBzpN33vt66QjQ4q6",
    "embedUrl": "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3280.003605559749!2d137.730321!3d34.705089!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x601adf8486761175%3A0x99f2ee384c003bdd!2z44K044O844Or44OJ44K444Og5rWc5p2-6Z2Z5bKh!5e0!3m2!1sja!2sjp!4v1791264399589!5m2!1sja!2sjp"
  },
  {
    "id": "tsudanuma",
    "name": "津田沼千葉",
    "area": "kanto",
    "lat": 35.6830105,
    "lng": 140.0243785,
    "access": "京成津田沼駅より徒歩2分／千葉県習志野市津田沼5-12-4 NARASHINO CREST 地下1階",
    "gmapUrl": "https://www.google.com/maps/search/?api=1&query=%E3%82%B4%E3%83%BC%E3%83%AB%E3%83%89%E3%82%B8%E3%83%A0%E6%B4%A5%E7%94%B0%E6%B2%BC%E5%8D%83%E8%91%89",
    "embedUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.755961913465!2d140.02437849999998!3d35.6830105!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6022802c04f86bdd%3A0x28a304d5d2770da1!2z44K044O844Or44OJ44K444OgIOa0peeUsOayvOWNg-iRiQ!5e0!3m2!1sja!2sjp!4v1791266887266!5m2!1sja!2sjp"
  },
  {
    "id": "minamifunabashi",
    "name": "南船橋千葉",
    "area": "kanto",
    "lat": 35.6875495,
    "lng": 139.9938278,
    "access": "JR南船橋駅より徒歩約10分／京成船橋競馬場駅より徒歩約5分",
    "gmapUrl": "https://maps.app.goo.gl/jrv64QJYb6ewbApj6",
    "embedUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.571584852912!2d139.9938278!3d35.687549499999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60187fc12cb002bb:0x5dfafdab0d014319!2z44K044O844Or44OJ44K444OgIOWNl-iIueapi-WNg-iRiQ!5e0!3m2!1sja!2sjp!4v1791267059070!5m2!1sja!2sjp"
  },
{
  "id": "totsuka",
  "name": "戸塚神奈川",
  "area": "kanto",
  "lat": 35.4014617,
  "lng": 139.5347614,
  "access": "JR・市営地下鉄ブルーライン 戸塚駅より徒歩1分／JR地下改札から直結",
  "gmapUrl": "https://maps.app.goo.gl/SkBcdKYiKuV93JvH9",
  "embedUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3252.1528489537136!2d139.5347614!3d35.4014617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60185a84ebec6e17:0xbbe180d04a86b88c!2z44K044O844Or44OJ44K444OgIOaIuOWhmuelnuWliOW3nQ!5e0!3m2!1sja!2sjp!4v1791267466053!5m2!1sja!2sjp"
}
];

let mapArea = 'tokyo';
let selectedMapStoreId = 'hamamatsucho';
let mapReady = false;

function getAreaStores(area) {
  return STORES
    .filter(store => store.area === area)
    .sort((a, b) => officialStoreOrder.indexOf(a.name) - officialStoreOrder.indexOf(b.name));
}

function renderMapStoreButtons(area) {
  const holder = document.getElementById('map-store-buttons');
  if (!holder) return;
  holder.innerHTML = getAreaStores(area).map(store => (
    `<button type="button" class="map-store-button${store.id === selectedMapStoreId ? ' active' : ''}" data-store-id="${store.id}" aria-pressed="${store.id === selectedMapStoreId}">${store.name}</button>`
  )).join('');
}

function updateStoreMap() {
  const store = STORES.find(item => item.id === selectedMapStoreId);
  const frame = document.getElementById('hyrox-store-map');
  if (!store || !frame) return;

  frame.title = `${store.name}のGoogleマップ`;
  document.getElementById('map-selected-name').textContent = store.name;
  document.getElementById('map-selected-access').textContent = store.access;
  const link = document.getElementById('map-external-link');
  link.href = store.gmapUrl;
  link.setAttribute('aria-label', `${store.name}をGoogleマップで開く（別タブ）`);

  document.querySelectorAll('.map-area-btn').forEach(button => {
    const selected = button.dataset.mapArea === mapArea;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  renderMapStoreButtons(mapArea);
  if (mapReady && frame.getAttribute('src') !== store.embedUrl) {
    frame.src = store.embedUrl;
  }
}

function setMapArea(area) {
  const stores = getAreaStores(area);
  if (!stores.length) return;
  mapArea = area;
  if (!stores.some(store => store.id === selectedMapStoreId)) {
    selectedMapStoreId = stores[0].id;
  }
  mapReady = true;
  updateStoreMap();
}

function focusStoreMap(storeId) {
  const store = STORES.find(item => item.id === storeId);
  if (!store) return;
  selectedMapStoreId = store.id;
  mapArea = store.area;
  mapReady = true;
  updateStoreMap();
}

function openStoreMap(storeId) {
  focusStoreMap(storeId);
  const section = document.getElementById('access-map');
  if (section) section.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}

function setupLazyMap() {
  const section = document.getElementById('access-map');
  if (!section) return;
  updateStoreMap();
  document.querySelectorAll('.map-area-btn').forEach(button => {
    button.addEventListener('click', () => setMapArea(button.dataset.mapArea));
  });
  document.getElementById('map-store-buttons')?.addEventListener('click', event => {
    const button = event.target.closest('.map-store-button');
    if (button) focusStoreMap(button.dataset.storeId);
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        mapReady = true;
        updateStoreMap();
        observer.disconnect();
      }
    }, { rootMargin: '300px 0px' });
    observer.observe(section);
  } else {
    mapReady = true;
    updateStoreMap();
  }
}

function setupStoreFilters() {
  const grid = document.querySelector('.stores-grid');
  const cards = Array.from(document.querySelectorAll('.store-card'));
  const badge = document.getElementById('store-count-badge');
  if (!grid || cards.length === 0) return;

  const search = document.getElementById('store-query');
  const normalize = text => text.normalize('NFKC').toLowerCase().replace(/\s/g, '');
  const labels = cards.map(card => normalize([...card.querySelectorAll('h3, .store-nearest, .store-addr')].map(el => el.textContent).join('')));
  const applyFilter = (area) => {
    const query = normalize(search.value);
    let visibleCount = 0;
    let plannedCount = 0;
    cards.forEach((card, i) => {
      const isVisible = (area === 'all' || card.dataset.area === area) && labels[i].includes(query);
      card.classList.toggle('is-hidden', !isVisible);
      if (isVisible) {
        if (card.dataset.storeState === 'planned') plannedCount += 1;
        else visibleCount += 1;
      }
    });
    document.querySelectorAll('.store-filter-btn').forEach(button => {
      button.classList.toggle('active', button.dataset.areaFilter === area);
      button.setAttribute('aria-pressed', String(button.dataset.areaFilter === area));
    });
    if (badge) badge.textContent = `対応${visibleCount}店舗`;
    const plannedBadge = document.getElementById('store-planned-badge');
    if (plannedBadge) { plannedBadge.textContent = `HYROX導入予定${plannedCount}店舗`; plannedBadge.hidden = plannedCount === 0; }
    const activeButton = document.querySelector(`.store-filter-btn[data-area-filter="${area}"]`);
    const label = activeButton ? activeButton.textContent.trim() : 'この地域';
    document.getElementById('store-results').textContent = `${label}：対応${visibleCount}店舗${plannedCount ? `、HYROX導入予定${plannedCount}店舗` : ''}`;
    document.getElementById('store-empty').hidden = visibleCount + plannedCount > 0;
    document.getElementById('store-filter-reset').hidden = area === 'all' && !query;
    document.querySelector('.store-scroll-controls').hidden = visibleCount < 2;
    grid.classList.toggle("single", visibleCount === 1);
    grid.dispatchEvent(new Event('storefilterchange'));
    grid.scrollTo({ left: 0, behavior: 'instant' });
    buildStoreDots();
  };

  document.querySelectorAll('.store-filter-btn').forEach(button => {
    button.addEventListener('click', () => applyFilter(button.dataset.areaFilter));
  });

  document.querySelectorAll('#store-filter-reset, [data-store-reset]').forEach(button => button.addEventListener('click', () => { search.value = ''; applyFilter('all'); document.querySelector('[data-area-filter="all"]').focus({ preventScroll: true }); }));
  search.addEventListener('input', () => applyFilter(document.querySelector('.store-filter-btn.active').dataset.areaFilter));
  applyFilter('all');
}

function buildStoreDots() {
  const grid = document.querySelector('.stores-grid');
  if (!grid) return;
  const prev = document.getElementById('store-scroll-prev');
  const next = document.getElementById('store-scroll-next');
  const position = document.getElementById('store-scroll-position');
  let intended = 0, pending = false;
  const visible = () => [...grid.querySelectorAll('.store-card:not(.is-hidden)')];
  const start = card => card.getBoundingClientRect().left - grid.getBoundingClientRect().left + grid.scrollLeft;
  const update = () => {
    const cards = visible();
    const max = Math.max(0, grid.scrollWidth - grid.clientWidth);
    prev.disabled = grid.scrollLeft <= 2;
    next.disabled = grid.scrollLeft >= max - 2;
    const bounds = grid.getBoundingClientRect();
    const indices = cards.map((card, i) => ({r: card.getBoundingClientRect(), i})).filter(({r}) => Math.min(r.right, bounds.right) - Math.max(r.left, bounds.left) > Math.min(r.width / 2, 40)).map(x => x.i);
    const first = indices[0] ?? 0, last = indices.at(-1) ?? first;
    const singleCard = matchMedia('(max-width: 768px)').matches;
    const nearest = cards.reduce((best, card, i) => Math.abs(start(card) - grid.scrollLeft) < Math.abs(start(cards[best]) - grid.scrollLeft) ? i : best, 0);
    position.textContent = cards.length ? (singleCard ? `${nearest + 1} / ${cards.length}` : `${first + 1}${last > first ? '–' + (last + 1) : ''} / ${cards.length}`) : '0店舗';
    if (Math.abs(grid.scrollLeft - intended) < 2) pending = false;
  };
  const move = direction => {
    const cards = visible();
    const x = pending ? intended : grid.scrollLeft;
    const target = direction > 0 ? cards.find(card => start(card) > x + 8) : [...cards].reverse().find(card => start(card) < x - 8);
    if (target) { intended = Math.max(0, Math.min(start(target), grid.scrollWidth - grid.clientWidth)); pending = true; grid.scrollTo({left: intended, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'}); }
  };
  if (!grid.dataset.scrollReady) {
    grid.dataset.scrollReady = 'true';
    prev.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    grid.addEventListener('scroll', update, {passive: true});
    ['pointerdown','wheel','scrollend','storefilterchange'].forEach(type => grid.addEventListener(type, () => { pending = false; }, {passive: true}));
    grid.addEventListener('keydown', event => {
      if (event.target !== grid) return;
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1); }
      if (event.key === 'Home' || event.key === 'End') { event.preventDefault(); grid.scrollTo({left: event.key === 'Home' ? 0 : grid.scrollWidth, behavior: 'instant'}); }
    });
    grid.addEventListener('focusin', event => {
      if (event.target === grid) return;
      const card = event.target.closest('.store-card');
      if (!card) return;
      const rect = card.getBoundingClientRect(), bounds = grid.getBoundingClientRect();
      if (rect.left < bounds.left || rect.right > bounds.right) grid.scrollTo({left: start(card), behavior: 'instant'});
    });
    new ResizeObserver(update).observe(grid);
  }
  requestAnimationFrame(update);
}

function setupEquipmentScrollHint() {
  const wrap = document.getElementById('equipment-table-wrap');
  if (!wrap) return;
  wrap.addEventListener('scroll', () => {
    if (wrap.scrollLeft > 12) wrap.classList.add('has-scrolled');
  }, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
  const orderClasses = [
    'store-order-hamamatsucho',
    'store-order-ginza',
    'store-order-harajuku-tokyo',
    'store-order-harajuku-annex',
    'store-order-toyocho',
    'store-order-urayasu',
    'store-order-chiba',
    'store-order-makuhari',
    'store-order-maebashi',
    'store-order-saitama',
    'store-order-hamamatsu',
    'store-order-kashihara',
    'store-order-hakata',
    'store-order-tsudanuma',
    'store-order-minamifunabashi',
    'store-order-totsuka'
  ];

  document.querySelectorAll('.stores-grid, .map-grid').forEach((container) => {
    orderClasses.forEach((className) => {
      const item = container.querySelector(`.${className}`);
      if (item) container.appendChild(item);
    });
  });

  const tableBody = document.querySelector('.equipment-table tbody');
  if (tableBody) {
    const storeOrder = ['hamamatsucho', 'ginza', 'harajuku-tokyo', 'harajuku-annex', 'toyocho', 'urayasu', 'chiba', 'makuhari', 'maebashi', 'saitama', 'hamamatsu', 'kashihara', 'hakata', 'tsudanuma', 'minamifunabashi', 'totsuka'];
    storeOrder.forEach((storeId) => {
      const row = tableBody.querySelector(`tr[data-store-id="${storeId}"]`);
      if (row) tableBody.appendChild(row);
    });
  }

  setupLazyMap();
  setupStoreFilters();
  setupEquipmentScrollHint();
});

// The existing Chiba availability label opens its own native accessible dialog.
(() => {
  const dialog = document.getElementById('store-condition-dialog');
  const trigger = document.querySelector('[data-store-condition="chiba"]');
  if (!dialog || !trigger) return;
  trigger.addEventListener('click', () => dialog.showModal());
  dialog.querySelector('[data-store-condition-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => trigger.focus({ preventScroll: true }));
})();

// Store-to-comparison navigation preserves the origin and returns keyboard focus.
(() => {
  let origin;
  let originArea;
  let storeId;
  const back = document.getElementById('equipment-return');
  const status = document.getElementById('equipment-selection-status');
  const wrap = document.getElementById('equipment-table-wrap');
  document.querySelectorAll('[data-equipment-store]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      storeId = link.dataset.equipmentStore;
      const row = document.querySelector(`.equipment-table tr[data-store-id="${storeId}"]`);
      if (!row) return;
      const area = document.querySelector(`.store-card[data-store-id="${storeId}"]`)?.dataset.area;
      setEquipmentArea(area || 'all');
      origin = link;
      originArea = document.querySelector('.store-filter-btn.active')?.dataset.areaFilter || 'all';
      document.querySelectorAll('.equipment-table tr.is-selected').forEach(item => item.classList.remove('is-selected'));
      row.classList.add('is-selected');
      const headings = [...document.querySelectorAll('.equipment-table thead th')].slice(1);
      [...row.querySelectorAll('td[data-status]')].forEach((cell, index) => {
        if (cell.querySelector('.equipment-cell-heading')) return;
        const label = document.createElement('span');
        label.className = 'equipment-cell-heading';
        label.textContent = headings[index]?.textContent.trim() || '';
        cell.prepend(label);
      });
      row.tabIndex = -1;
      status.textContent = `${row.querySelector('th').textContent.trim()}の設備・利用条件`;
      back.hidden = false;
      wrap.scrollLeft = 0;
      showStore(storeId);
      const panel = document.getElementById('selected-store');
      const card = link.closest('.store-card');
      const title = document.createElement('h3');
      title.textContent = row.querySelector('th').textContent + 'の設備・利用条件';
      const list = document.createElement('ul');
      [...row.cells].slice(1).forEach((cell, i) => {
        const entry = document.createElement('li');
        entry.textContent = eventNames[i] + '　' + cell.querySelector('.equipment-status-label').textContent;
        entry.dataset.status = cell.dataset.status;
        list.append(entry);
      });
      panel.replaceChildren(title, list, card.querySelector('.conditions').cloneNode(true), card.querySelector('.contact-options').cloneNode(true));
      panel.hidden = false;
      wrap.scrollTop = row.offsetTop - row.closest('table').tHead.offsetHeight;
      panel.focus({preventScroll:true});
      panel.scrollIntoView({block:'start'});
    });
  });
  back.addEventListener('click', () => {
    if (!origin) return;
    const card = document.querySelector(`.store-card[data-store-id="${storeId}"]`);
    if (card.classList.contains('is-hidden')) {
      const filter = document.querySelector(`.store-filter-btn[data-area-filter="${originArea}"]`) || document.querySelector('.store-filter-btn[data-area-filter="all"]');
      filter.click();
    }
    card.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
    origin.focus({ preventScroll: true });
  });
})();

// Small-screen navigation and native modal focus stay in the browser's normal model.
(() => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('header-navigation');
  const close = () => { toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); };
  toggle.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') !== 'true'; toggle.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open); });
  nav.addEventListener('click', event => { if (event.target.closest('a')) close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { close(); toggle.focus(); } });
  document.addEventListener('click', event => { if (!event.target.closest('.site-header')) close(); });
  matchMedia('(min-width: 1024px)').addEventListener('change', close);
  document.querySelectorAll('img[onclick]').forEach(image => image.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); image.click(); } }));
  document.querySelectorAll('#rule-modal, #lightbox').forEach(dialog => dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const items = [...dialog.querySelectorAll('button, a[href], [tabindex="0"]')].filter(item => item.getClientRects().length);
    const first = items[0], last = items.at(-1);
    if ((!event.shiftKey && document.activeElement === last) || (event.shiftKey && document.activeElement === first)) { event.preventDefault(); (event.shiftKey ? last : first)?.focus(); }
  }));
  document.getElementById('rule-modal').addEventListener('cancel', event => { event.preventDefault(); closeRuleModal(); });
  document.getElementById('lightbox').addEventListener('cancel', event => { event.preventDefault(); closeLightbox(); });
  document.querySelectorAll('.tab-btn').forEach(button => button.setAttribute('aria-pressed', String(button.classList.contains('active'))));
})();

// Equipment comparison: one geographic area at a time; all original data stays in the table.
function setEquipmentArea(area) {
  const buttons = [...document.querySelectorAll('[data-equipment-area]')];
  const region = buttons.find(button => button.dataset.equipmentArea === area);
  if (!region) return;
  let count = 0;
  document.querySelectorAll('.equipment-table tbody tr[data-store-id]').forEach(row => {
    const card = document.querySelector(`.store-card[data-store-id="${row.dataset.storeId}"]`);
    row.hidden = area !== 'all' && card?.dataset.area !== area;
    if (!row.hidden) count++;
  });
  buttons.forEach(button => {
    const selected = button === region;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  document.getElementById('equipment-area-status').textContent = `${region.textContent}：${count}店舗`;
  const wrap = document.getElementById('equipment-table-wrap');
  if (wrap) wrap.scrollTop = 0;
}
document.querySelectorAll('[data-equipment-area]').forEach(button => {
  button.addEventListener('click', () => {
    setEquipmentArea(button.dataset.equipmentArea);
    document.getElementById('selected-store').hidden = true;
    document.getElementById('equipment-return').hidden = true;
    document.querySelectorAll('.equipment-table tr.is-selected').forEach(row => row.classList.remove('is-selected'));
    document.getElementById('equipment-selection-status').textContent = '表内を横にスクロールして、8種目の対応状況をご確認ください。';
  });
});
document.addEventListener('DOMContentLoaded', () => setEquipmentArea('tokyo'));

// Keep cards and the selected-store panel in sync with the comparison table.
const eventNames = ['スキーエルゴ', 'スレッドプッシュ', 'スレッドプル', 'バーピーブロードジャンプ', 'ローイング', 'ファーマーズキャリー', 'サンドバッグランジ', 'ウォールボール'];
document.querySelectorAll('.store-card').forEach(card => {
  const row = document.querySelector(`.equipment-table tr[data-store-id="${card.dataset.storeId}"]`);
  const primary = card.querySelector('.store-primary');
  const summary = document.createElement('div');
  summary.className = 'practice';
  for (const [status, label] of [['same','できる種目'], ['pending','代替設備で練習']]) {
    const names = eventNames.filter((name, i) => row.cells[i + 1].dataset.status === status);
    if (!names.length) continue;
    const heading = document.createElement('strong');
    heading.textContent = label;
    summary.append(heading, names.join('、'));
  }
  const conditions = document.createElement('p');
  conditions.className = 'conditions';
  conditions.textContent = '利用条件｜スクール・イベント時は利用制限あり。時間・予約の要否・追加料金は店舗にご確認ください。';
  const slot = card.querySelector('.store-condition-slot');
  (slot || primary).before(summary, conditions);
  const actions = document.createElement('div');
  actions.className = 'contact-options';
  const phone = card.querySelector('.store-phone');
  phone.textContent = 'HYROXの利用を電話で相談　' + phone.textContent.replace('TEL ', '');
  actions.append(phone);
  const trial = card.querySelector('a[href*="/kengaku/"]');
  if (trial) actions.append(trial);
  primary.after(actions);
});
showStore(document.getElementById('pricing-store-select').value);
