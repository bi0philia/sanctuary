export interface SiteZone {
  id: string;
  name: string;
  areaRatioNote: string;
  category: 'facility' | 'cultivation' | 'circulation';
  summary: string;
  plantsOrItems: string[];
  designRules: string[];
  workflowStep: string;
}

export const SITE_ZONES: Record<string, SiteZone> = {
  shelter: {
    id: 'shelter',
    name: '농촌체류형 쉼터 (10평 / 33㎡ 이하 · 핵심 작업실)',
    areaRatioNote: '연면적 33㎡ 이하 (주택 수 미포함 유지)',
    category: 'facility',
    summary:
      '1인 전용 핵심 창작 아틀리에. 습식(추출·세척·펄프) ↔ 건식(재료 배합·드로잉) ↔ 건조/아카이브 3구역을 철저히 분리해 설계합니다.',
    plantsOrItems: [
      '습식 존 (약 3평): 소형 구리/스텐 증류기, 깊은 스텐 싱크대, 배수 거름망, 강제 환기팬',
      '건식 존 (약 4.5평): 원목 작업대, 막자사발·유리판(안료 연마), 드로잉·오브제 제작',
      '건조·아카이브 존 (약 2.5평): 벽면/천장 건조 선반, 제습기, 차광 유리병 보관장',
    ],
    designRules: [
      '전기 계약전력 사전 확인 (인덕션/전열 증류기 + 제습기 + 냉난방 동시 가동 시 최소 5kW 이상 권장)',
      '농촌체류형 쉼터는 데크·정화조·주차면 등 지자체 설치 기준 및 소방(소화기·감지기) 요건 준수',
      '고양이 동반 시 추출/에센셜 오일 보관장은 밀폐 캐비닛으로 분리',
    ],
    workflowStep: '③ 습식 추출 → ④ 건식 예술 재료 제작 → ⑤ 건조·아카이브',
  },
  greenhouse: {
    id: 'greenhouse',
    name: '농업용 온실 (20~30평 · 사계절 재배 + 전처리·건조·보관)',
    areaRatioNote: '창고 별도 신축 없이 넉넉한 온실 하나로 통합',
    category: 'facility',
    summary:
      '3채(쉼터+온실+창고) 대신 2채 집중형의 핵심 축! 겨울철 허브 연속 재배, 수확 직후 1차 흙 털기·세척, 그늘 자연 건조, 농기구·화분 보관을 한곳에서 해결합니다.',
    plantsOrItems: [
      '사계절 온실 허브: 로즈마리, 라벤더, 타임, 세이지, 레몬그라스, 제라늄, 유칼립투스(독립 화분)',
      '전처리·건조 구역: 이동식 스테인리스 작업대, 천장 행잉 건조대, 차광망',
      '보관 구역: 농기구, 천연 점토(황토/백토), 화분, 퇴비 자재 선반',
    ],
    designRules: [
      '바닥 콘크리트 타설 금지! (농지법·그린벨트 단속 핵심 사유 → 쇄석·부직포·야자매트 등 투수성 마감 유지)',
      '쉼터 출입구와 5~8m 이내 최단 직선 동선 배치 (비·눈 오는 날 원물 운반 최소화)',
      '유칼립투스 등 강한 타감 식물은 온실 내 독립 대형 화분으로 격리 관리',
    ],
    workflowStep: '① 사계절 온실 수확 → ② 1차 손질·자연 건조 → 쉼터로 이동',
  },
  windbreak: {
    id: 'windbreak',
    name: '북서측 방풍림 & 강한 타감 수목 구역',
    areaRatioNote: '토지 북서쪽 외곽 경계 (겨울 찬바람 차단)',
    category: 'cultivation',
    summary:
      '겨울철 중부 지방 북서풍을 막아 온실과 쉼터를 보호하는 동시에, 솔잎·측백·편백 등 타감작용이 강한 침엽수를 허브밭과 자연스럽게 격리합니다.',
    plantsOrItems: ['한국 소나무(적송)', '측백나무', '편백(남향 보호 구역)'],
    designRules: [
      '떨어진 솔잎이 토양을 산성화하고 주변 발아를 억제하므로 노지 꽃밭과 최소 3m 이상 이격',
      '전정 가지·솔잎은 추출 원료 및 수제 종이(거친 섬유질 텍스처) 소재로 활용',
    ],
    workflowStep: '① 침엽수 가지·솔잎 수확 → 온실 1차 정리',
  },
  mugwort_zone: {
    id: 'mugwort_zone',
    name: '타감·번식 격리 베드 (쑥 & 박하)',
    areaRatioNote: '방근 시트(깊이 30cm+) 독립 구역',
    category: 'cultivation',
    summary:
      '한국 중부 노지 월동 최강자이자 지하경(뿌리) 번식력·타감작용이 매우 강한 쑥과 박하를 다른 꽃·허브밭과 물리적으로 격리한 구역입니다.',
    plantsOrItems: ['강화 약쑥 / 인진쑥 (강한 타감 + 올리브그린 안료/섬유질)', '박하 / 페퍼민트 (극강 뿌리 번식)'],
    designRules: [
      '쑥 구역과 박하 구역 사이도 방근판으로 분리해 서로 섞이지 않게 관리',
      '증류 후 쑥 찌꺼기는 말려 분쇄하면 천연 점토·한지 펄프의 최고의 보강 섬유가 됨',
    ],
    workflowStep: '① 노지 수확 → 온실 건조 → 쉼터 추출 & 섬유/안료화',
  },
  flower_dye_zone: {
    id: 'flower_dye_zone',
    name: '남향 노지 허브 & 천연 안료 꽃밭',
    areaRatioNote: '일조량 최상 남향 중앙부 (동반식물 혼식)',
    category: 'cultivation',
    summary:
      '한국 중부 노지에서 잘 자라며 타감작용이 적거나 동반 시너지를 내는 방향 허브와 100% 천연 물감·잉크용 꽃을 심는 메인 정원입니다.',
    plantsOrItems: [
      '배초향(방아) — 중부 노지 최강 아로마 허브',
      '국화 — 연황색 안료 & 향기',
      '메리골드 — 선명한 황금빛 천연 물감 + 선충 기피 동반식물',
      '맨드라미 — 강렬한 진홍·자주 천연 잉크',
      '로만 캐모마일 — 가장자리 지피 동반식물',
    ],
    designRules: [
      '햇빛이 온종일 드는 남향 중앙에 배치해 색소(안토시아닌·카로티노이드)와 정유 함량 극대화',
      '메리골드·캐모마일을 가장자리에 둘러 천연 병해충 방제(농약 0%) 실현',
    ],
    workflowStep: '① 꽃·허브 수확 → 온실 그늘 건조 → 쉼터 농축 안료·추출',
  },
  compost_loop: {
    id: 'compost_loop',
    name: '100% 생분해 순환 & 퇴비화 구역',
    areaRatioNote: '토지 하단 배수·통풍 양호 코너',
    category: 'circulation',
    summary:
      '합성 화학 재료가 0%이기 때문에 가능한 생추어리의 철학적 완성점! 추출 찌꺼기와 작업 후 남은 천연 점토·종이 부산물이 다시 흙으로 돌아가 식물의 양분이 됩니다.',
    plantsOrItems: [
      '3칸 목재 퇴비함 (신선 투입 / 발효 / 완숙)',
      '빗물 저금통 (온실 지붕 빗물 집수 → 노지 관수)',
    ],
    designRules: [
      '합성 아크릴·레진·화학 방부제가 0%이므로 작업 부산물을 안심하고 퇴비화 가능',
      '단, 유칼립투스·소나무 잎 대량은 발효 속도가 느리므로 잘게 파쇄 후 별도 부숙',
    ],
    workflowStep: '⑥ 작업 부산물 퇴비화 → ① 토양 환원 (완전 순환 루프)',
  },
};

export interface ArtRecipe {
  id: string;
  category: string;
  title: string;
  zeroChemicalBadge: string;
  baseMaterial: string;
  ingredients: { name: string; ratio: string; role: string }[];
  steps: string[];
  colorSources: string[];
  storageTip: string;
}

export const BIODEGRADABLE_RECIPES: ArtRecipe[] = [
  {
    id: 'natural_ink',
    category: '천연 물감 / 잉크',
    title: '식물 추출 잔여물 농축 수채 잉크',
    zeroChemicalBadge: '아크릴·합성안료 0%',
    baseMaterial: '증류 후 남은 식물 달임액(또는 꽃잎 농축액)',
    ingredients: [
      { name: '식물 추출 잔여 농축액', ratio: '70%', role: '천연 색소 & 은은한 잔향' },
      { name: '아라비아 검 (Gum Arabic) 수용액', ratio: '22%', role: '종이에 색소를 고착시키는 천연 바인더' },
      { name: '천연 꿀 또는 식물성 글리세린', ratio: '7%', role: '건조 후 갈라짐 방지·부드러운 발림' },
      { name: '정향(클로브) 또는 티트리 오일', ratio: '1% 미만 (1~2방울)', role: '곰팡이 억제 천연 방부' },
    ],
    steps: [
      '증류기에서 아로마를 뽑고 남은 식물 찌꺼기와 끓인 물을 면포로 걸러 진하게 졸입니다.',
      '따뜻한 농축액에 아라비아 검 가루(또는 미리 녹인 검액)를 천천히 풀어줍니다.',
      '꿀/식물성 글리세린을 섞어 점도를 맞추고, 식힌 뒤 정향 오일 1~2방울을 넣습니다.',
      '차광 유리병에 담아 냉암소 보관하며 한지·순면지에 채색합니다.',
    ],
    colorSources: [
      '맨드라미 → 진홍/자주',
      '메리골드 → 황금/오렌지',
      '쑥 → 올리브/카키그린',
      '국화 → 맑은 연황',
      '로즈마리/솔잎 → 웜 브라운',
    ],
    storageTip: '냉장 보관 시 2~4주, 물감 팬(고체화)으로 말리면 수개월 이상 보관 가능.',
  },
  {
    id: 'botanical_clay',
    category: '천연 점토 / 오브제',
    title: '식물 부산물 섬유 강화 천연 점토',
    zeroChemicalBadge: '레진·폴리머클레이 0%',
    baseMaterial: '건조 후 분쇄한 추출 식물 찌꺼기',
    ingredients: [
      { name: '건조·분쇄 식물 찌꺼기 (쑥·라벤더·솔잎 등)', ratio: '25~35%', role: '자연 질감·강도 보강 섬유·은은한 향기' },
      { name: '천연 황토 / 백토 (또는 밀가루·찹쌀가루)', ratio: '50%', role: '조형 바디 형성' },
      { name: '물 (또는 플로럴 워터)', ratio: '12~18%', role: '반죽 가소성 부여' },
      { name: '식용유(아마인유/해바라기유) + 소금 소량', ratio: '3~5%', role: '건조 균열 완화 & 천연 방부' },
    ],
    steps: [
      '추출이 끝난 식물 찌꺼기를 온실 건조대에서 바짝 말린 뒤 믹서/절구로 곱게 분쇄합니다.',
      '황토/백토(또는 찹쌀·밀가루)와 식물 가루를 건식으로 먼저 고르게 섞습니다.',
      '플로럴 워터와 오일을 조금씩 넣으며 손에 묻지 않을 때까지 치댑니다.',
      '성형 후 쉼터 건조 존(제습기 가동)에서 천천히 그늘 건조해 갈라짐을 막습니다.',
    ],
    colorSources: [
      '황토 + 쑥 가루 → 깊은 어시 브라운',
      '백토 + 메리골드 꽃잎 → 아이보리 골드 점박이',
      '백토 + 라벤더 찌꺼기 → 스톤 그레이 텍스처',
    ],
    storageTip: '완전 건조 후 표면에 밀랍 또는 아마인유를 얇게 닦아 마감하면 방습·내구성이 높아집니다.',
  },
  {
    id: 'texture_paste',
    category: '질감 페이스트 / 접착제',
    title: '탄산칼슘(분필) & 찹쌀·한천 천연 젯소/페이스트',
    zeroChemicalBadge: '아크릴 젯소·목공풀 0%',
    baseMaterial: '분필 가루(탄산칼슘) + 전분/한천',
    ingredients: [
      { name: '탄산칼슘 (천연 분필/호분 가루)', ratio: '55%', role: '불투명한 매트 바탕·입체 질감' },
      { name: '찹쌀풀 / 밀가루풀 (또는 끓인 한천액)', ratio: '40%', role: '100% 생분해성 천연 접착·바인더' },
      { name: '식초 또는 소금 극소량', ratio: '3%', role: '부패 지연' },
      { name: '식물성 글리세린 소량', ratio: '2%', role: '유연성 부여' },
    ],
    steps: [
      '찹쌀가루(또는 한천)를 물에 풀어 약불에서 투명해질 때까지 천천히 끓여 풀을 쑵니다.',
      '풀이 미지근해지면 체 친 탄산칼슘 가루를 조금씩 넣으며 나이프로 개어냅니다.',
      '순면 광목천이나 한지 위에 나이프로 발라 천연 질감 바탕재로 활용합니다.',
    ],
    colorSources: ['기본 순백/아이보리 + 천연 식물 잉크를 섞어 파스텔 톤 텍스처 구현'],
    storageTip: '천연 전분 기반이므로 사용할 만큼 소량 제작하고 남은 양은 냉장 1주 이내 사용.',
  },
  {
    id: 'handmade_paper',
    category: '수제 종이 / 바탕재',
    title: '아로마 식물 섬유질 수제 종이',
    zeroChemicalBadge: '표백제·합성사이징 0%',
    baseMaterial: '추출 잔여 식물 줄기·잎 섬유 + 닥나무/폐지 펄프',
    ingredients: [
      { name: '닥나무 펄프 또는 무표백 폐지 펄프', ratio: '70%', role: '종이의 기본 결속력' },
      { name: '추출 후 식물 섬유질 (쑥·솔잎·레몬그라스·꽃잎)', ratio: '28%', role: '독창적 결·향기·자연 색감' },
      { name: '황촉규 점액 (또는 한천 묽은 물)', ratio: '2%', role: '섬유 분산(전통 한지 원리)' },
    ],
    steps: [
      '쉼터 습식 존에서 펄프와 잘게 썬 식물 섬유를 물통에 풀어 균일하게 섞습니다.',
      '발틀(데클 프레임)로 떠내어 물기를 빼고 순면 광목천 사이에 얹어 압착합니다.',
      '벽면 건조판이나 건조대에서 자연 건조하면 향기가 살아 있는 100% 생분해 바탕재가 완성됩니다.',
    ],
    colorSources: ['말린 메리골드·맨드라미 꽃잎을 펄프에 띄우면 회화적 패턴이 그대로 박힙니다.'],
    storageTip: '완전 건조 후 제습된 아카이브 선반에 평평하게 보관.',
  },
];

export interface LandZoneComparison {
  zoneName: string;
  riskLevel: 'high' | 'medium' | 'low';
  shelterAllowed: string;
  greenhouseAllowed: string;
  keyNotes: string;
}

export const LAND_ZONE_COMPARISONS: LandZoneComparison[] = [
  {
    zoneName: '개발제한구역 (그린벨트)',
    riskLevel: 'high',
    shelterAllowed: '매우 까다로움 / 다수 지자체 제한',
    greenhouseAllowed: '허가/신고 필수 (고정식·바닥포장 시 위성단속·이행강제금 위험)',
    keyNotes:
      '지가가 매력적이지만 행정 스트레스가 가장 큼. 계약 전 반드시 해당 시·군청 개발제한구역 담당 부서에 지번으로 쉼터+온실 가능 여부를 서면/유선 확인해야 합니다.',
  },
  {
    zoneName: '계획관리지역 (농지: 전·답·과수원)',
    riskLevel: 'low',
    shelterAllowed: '농촌체류형 쉼터(33㎡ 이하) 설치 가장 수월',
    greenhouseAllowed: '농업용 온실 설치 용이 (비포장 바닥 유지)',
    keyNotes:
      '가장 이상적인 1순위 후보! 향후 소규모 작업실 확장이나 기반시설(전기·수도) 인입도 비교적 자유롭고 환금성도 높습니다.',
  },
  {
    zoneName: '생산관리지역 / 보전관리지역',
    riskLevel: 'medium',
    shelterAllowed: '농촌체류형 쉼터(33㎡ 이하) 설치 가능 (접도·방재 요건 확인)',
    greenhouseAllowed: '농업용 온실 설치 가능',
    keyNotes:
      '계획관리지역보다 땅값이 합리적이면서도 2채 집중형(쉼터+온실) 운영에 적합한 가성비 대안입니다.',
  },
  {
    zoneName: '농림지역 (농업진흥구역 vs 농업보호구역)',
    riskLevel: 'medium',
    shelterAllowed: '농촌체류형 쉼터 허용 범위 지자체 확인 필수 (진흥구역은 제약 많음)',
    greenhouseAllowed: '농업용 온실은 본래 목적에 부합해 비교적 수월',
    keyNotes:
      '농업진흥구역(절대농지)은 행위 제한이 크므로, 농림지역을 본다면 농업보호구역 위주로 검토하세요.',
  },
];

export const LEGAL_CHECKLIST: {
  id: string;
  category: string;
  title: string;
  detail: string;
}[] = [
  {
    id: 'l1',
    category: '토지 계약 전 필수',
    title: '토지이음(eum.go.kr)에서 용도지역·그린벨트·농업진흥구역 여부 조회',
    detail: '지번 입력으로 개발제한구역, 상수원보호구역, 군사시설보호구역 등 중첩 규제를 즉시 확인합니다.',
  },
  {
    id: 'l2',
    category: '그린벨트 매물 시',
    title: '지자체 개발제한구역 담당 부서에 쉼터(10평) + 온실 허가 여부 직접 확인',
    detail: '부동산 중개사 구두 설명만 믿지 말고, 해당 지번으로 설치 가능 여부를 공무원에게 직접 확인합니다.',
  },
  {
    id: 'l3',
    category: '쉼터 설치 요건',
    title: '농촌체류형 쉼터 접도 요건(현황도로·소방차 진입 가능 여부) 확인',
    detail: '연면적 33㎡ 이하, 주택 수 미포함 유지 조건과 데크·정화조·주차장 기준을 지자체 조례로 체크합니다.',
  },
  {
    id: 'l4',
    category: '온실 단속 예방',
    title: '온실 바닥 콘크리트 타설 금지 및 가설건축물 축조신고 확인',
    detail: '바닥은 흙·쇄석·야자매트로 투수성을 유지해 위성 단속 및 농지법 위반 리스크를 원천 차단합니다.',
  },
  {
    id: 'l5',
    category: '기반시설 (작업실 필수)',
    title: '전기 인입 거리 및 계약전력(최소 5kW+) 증설 가능 여부 확인',
    detail: '전봇대가 200m 이상 멀면 한전 인입 분담금이 수백만 원 이상 추가될 수 있습니다.',
  },
  {
    id: 'l6',
    category: '기반시설 (습식 존)',
    title: '상수도 인입 또는 지하수(소형 관정) + 오수·배수 처리 경로 확인',
    detail: '습식 추출·세척·수제종이 펄프 작업에 물과 배수가 필수입니다. 정화조 설치 가능 여부도 확인하세요.',
  },
];
