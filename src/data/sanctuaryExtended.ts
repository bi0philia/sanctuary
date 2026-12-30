export type EquipmentCategory =
  | 'facility'
  | 'extraction'
  | 'art_tools'
  | 'greenhouse_garden';

export interface EquipmentItem {
  id: string;
  category: EquipmentCategory;
  name: string;
  purpose: string;
  budgetRange: string;
  budgetMidManwon: number;
  whereToBuy: string;
  howToUse: string;
  priority: '필수' | '권장' | '확장';
}

export const EQUIPMENT_CATEGORY_LABELS: Record<EquipmentCategory, string> = {
  facility: '2채 핵심 시설 & 기반',
  extraction: '추출 · 습식 장비',
  art_tools: '100% 생분해 예술 도구',
  greenhouse_garden: '온실 · 재배 · 순환 자재',
};

export const EQUIPMENT_ITEMS: EquipmentItem[] = [
  {
    id: 'eq_shelter',
    category: 'facility',
    name: '농촌체류형 쉼터 (10평 / 33㎡ 이하 모듈러)',
    purpose: '1인 핵심 창작 아틀리에 (습식 추출 + 건식 배합·드로잉 + 제습 아카이브)',
    budgetRange: '3,200만 ~ 4,500만 원 (내부 습식/가벽 옵션 포함)',
    budgetMidManwon: 3800,
    whereToBuy: '국내 농촌체류형 쉼터 전문 모듈러 제작사 (경기도·충청권 공장 직접 방문 견적 비교)',
    howToUse:
      '계약 전 "습식 존(싱크·배수·환기후드) + 가벽 분리 + 5kW 이상 분전반"을 맞춤 설계로 요청하세요. 지자체 신고(가설건축물 축조신고) 및 소방시설(소화기·단독경보형 감지기) 설치 필수.',
    priority: '필수',
  },
  {
    id: 'eq_greenhouse',
    category: 'facility',
    name: '농업용 온실 (20~30평, 파이프 단동/PC 온실)',
    purpose: '사계절 허브 재배 + 1차 손질·자연 건조 + 농기구·자재 보관 통합',
    budgetRange: '800만 ~ 1,800만 원 (파이프 비닐 800~1,200만 / 폴리카보네이트 1,500~2,200만)',
    budgetMidManwon: 1400,
    whereToBuy: '지역 농업용 비닐하우스 시공업체, 농협 영농자재센터, 그린하우스 전문 시공사',
    howToUse:
      '바닥 콘크리트 타설은 절대 금지! 제초매트 + 쇄석(자갈) 또는 야자매트로 투수성을 유지하세요. 천창/측창 자동 개폐기와 차광막(여름철 50~70%)을 함께 시공하면 관리가 훨씬 편합니다.',
    priority: '필수',
  },
  {
    id: 'eq_still',
    category: 'extraction',
    name: '소형 수증기 증류기 (10L ~ 20L 구리 알렘빅 또는 스테인리스)',
    purpose: '식물 원물에서 에센셜 오일과 하이드로졸(플로럴 워터) 직접 추출',
    budgetRange: '45만 ~ 130만 원 (스텐 10~20L 45~80만 / 포르투갈 구리 알렘빅 80~130만)',
    budgetMidManwon: 85,
    whereToBuy: '국내 스테인리스 증류기 전문 제작몰, 해외 Copper-Alembic 직구, 네이버 스마트스토어 실험·증류 자재',
    howToUse:
      '바스켓에 원물을 70~80% 채우고(너무 꾹 누르지 않기) 하단에 물을 넣어 가열합니다. 냉각수 순환 펌프를 연결해 응축시키고, 유수분리기(에센셜 오일 세퍼레이터)로 상층 오일과 하층 하이드로졸을 분리합니다. 3kW 인덕션과 궁합이 좋습니다.',
    priority: '필수',
  },
  {
    id: 'eq_induction_pump',
    category: 'extraction',
    name: '3kW 상업용 1구 인덕션 + 냉각수 순환 펌프·유수분리기',
    purpose: '화기(가스) 없이 안전한 증류 가열 및 냉각수 절수 순환',
    budgetRange: '25만 ~ 45만 원',
    budgetMidManwon: 35,
    whereToBuy: '업소용 주방마켓(황학동/온라인), 실험기구몰(사이언스마켓·대한과학)',
    howToUse:
      '물탱크(50L 아이스박스/말통)에 수중 펌프와 얼음팩을 넣어 냉각수를 순환시키면 수돗물 낭비 없이 2~3시간 증류가 가능합니다. 인덕션과 제습기를 같은 멀티탭에 꽂지 마세요.',
    priority: '필수',
  },
  {
    id: 'eq_dehumidifier',
    category: 'extraction',
    name: '산업용/대용량 제습기 (일일 20L+ 연속 배수형)',
    purpose: '10평 쉼터 내 건조·아카이브 존 습도 45~50% 유지 (수제종이·점토·천연안료 곰팡이 방지)',
    budgetRange: '35만 ~ 65만 원',
    budgetMidManwon: 50,
    whereToBuy: 'LG/위닉스/캐리어 공식몰, 쿠팡·다나와',
    howToUse:
      '연속 배수 호스를 습식 존 배수구로 연결해 두면 물통 비울 필요 없이 장마철에도 100% 생분해 재료와 작품을 안전하게 건조·보관할 수 있습니다.',
    priority: '필수',
  },
  {
    id: 'eq_muller',
    category: 'art_tools',
    name: '유리 안료 연마판 & 뮬러 (Glass Slab & Muller) + 도자기 막자사발',
    purpose: '건조 분쇄한 식물 안료·황토·탄산칼슘을 아라비아 검과 곱게 분산·연마',
    budgetRange: '8만 ~ 20만 원',
    budgetMidManwon: 14,
    whereToBuy: '화방넷, 호미화방, 알파문구, 해외 수제물감 도구몰(Kremer Pigments 등)',
    howToUse:
      '강화 불투명 유리판 위에 식물 농축액/안료와 아라비아 검을 올리고 뮬러로 8자(∞) 그리듯 10~15분 연마하면 입자가 고와져 발색과 접착력이 극대화됩니다.',
    priority: '필수',
  },
  {
    id: 'eq_binders',
    category: 'art_tools',
    name: '100% 천연 바인더·보조제 스타터 세트',
    purpose: '아라비아 검, 탄산칼슘(호분), 밀랍(정제 비즈왁스), 아마인유, 식물성 글리세린, 한천 가루',
    budgetRange: '10만 ~ 18만 원',
    budgetMidManwon: 14,
    whereToBuy: '화방넷(아라비아검·호분·아마인유), 천연비누/화장품 원료몰(왓솝·에코팩토리), 전통한지·식자재몰',
    howToUse:
      '아라비아 검 가루는 따뜻한 물 2 : 검 1 비율로 하루 불려 녹인 뒤 면포로 걸러 냉장 보관합니다. 밀랍+아마인유(1:3 중탕)는 천연 점토 오브제 방습 마감 왁스로 활용하세요.',
    priority: '필수',
  },
  {
    id: 'eq_paper_deckle',
    category: 'art_tools',
    name: '수제 종이 발틀 (데클 프레임 A4/A3) + 닥나무 펄프 & 순면 광목천',
    purpose: '추출 후 식물 섬유질(쑥·솔잎·꽃잎)을 섞어 100% 생분해 수제 종이 제작',
    budgetRange: '8만 ~ 15만 원',
    budgetMidManwon: 12,
    whereToBuy: '전주/안동 한지 재료상, 스마트스토어 수제종이 키트, 동대문 종합시장(무표백 광목천)',
    howToUse:
      '습식 존 대형 사각 대야에 물 + 닥나무 펄프 + 잘게 썬 식물 섬유를 풀고 발틀로 떠낸 뒤, 젖은 광목천 사이에 포개어 압착 후 벽면 건조판에 말립니다.',
    priority: '권장',
  },
  {
    id: 'eq_stainless_table',
    category: 'greenhouse_garden',
    name: '온실용 이동식 스테인리스 간이 작업대 + 행잉 건조망/선반',
    purpose: '온실 북측에서 수확물 1차 흙 털기, 분갈이, 그늘 자연 건조, 농기구·점토 보관',
    budgetRange: '30만 ~ 60만 원',
    budgetMidManwon: 45,
    whereToBuy: '업소용 주방 스텐 작업대(바퀴형), 코스트코/이케아 스틸 선반, 농자재몰 허브 건조망',
    howToUse:
      '바닥에 고정하지 않는 이동식(바퀴형)으로 두면 온실 본연의 농업 목적에 완전히 부합합니다. 북측에 배치해 남쪽 햇빛을 가리지 않도록 합니다.',
    priority: '필수',
  },
  {
    id: 'eq_root_barrier',
    category: 'greenhouse_garden',
    name: '방근 시트 (깊이 30~40cm) + 3칸 목재 퇴비함 + 빗물 저금통',
    purpose: '쑥·박하 뿌리 번식 및 타감작용 물리적 격리 + 100% 생분해 퇴비·빗물 순환',
    budgetRange: '35만 ~ 70만 원',
    budgetMidManwon: 50,
    whereToBuy: '농자재 백화점(방근시트/HDPE), 지자체 빗물저금통 지원사업(보조금 50~90% 확인!), 목재소 DIY',
    howToUse:
      '쑥과 박하 구역 둘레를 35cm 깊이로 파고 방근 시트를 수직으로 둘러 묻습니다. 빗물 저금통은 온실 지붕 홈통에 연결해 노지 관수용으로 쓰세요.',
    priority: '필수',
  },
  {
    id: 'eq_hydroponics',
    category: 'greenhouse_garden',
    name: '온실용 DWC 수경재배 랙 세트 (36포트 기준 + 에어펌프·pH/EC 측정기·유기 액비)',
    purpose: '박하·바질·레몬밤·배초향 등 습윤 선호 아로마 허브의 사계절 무토양·청정 수확',
    budgetRange: '40만 ~ 70만 원',
    budgetMidManwon: 50,
    whereToBuy: '국내 수경재배 전문몰(파밍보이·그린팜·스마트스토어), 아마존/알리(pH·EC 펜형 미터), 유기농 자재몰(해조 액비)',
    howToUse:
      '양액 탱크는 반드시 차광(빛 차단)해 녹조를 막고, 에어스톤으로 24시간 산소를 공급합니다. 천연 유기 액비(바이오포닉스) 사용 시 DWC 또는 코코피트 배지경이 막힘 없이 가장 안정적입니다.',
    priority: '권장',
  },
];

export type CropPhase = 'none' | 'sow' | 'grow' | 'harvest' | 'winter';

export interface CropTimelineItem {
  id: string;
  name: string;
  zone: 'open_field' | 'greenhouse';
  propagation: string;
  harvestTarget: string;
  artUse: string;
  /** 12 elements for Jan (index 0) to Dec (index 11) */
  months: CropPhase[];
  tip: string;
}

export const CROP_TIMELINES: CropTimelineItem[] = [
  {
    id: 'c_mugwort',
    name: '쑥 (강화 약쑥·인진쑥)',
    zone: 'open_field',
    propagation: '봄 포기나누기 / 뿌리 정식 (방근판 격리 필수)',
    harvestTarget: '5~6월(단오 전후 정유·향 최고), 9월 2차 수확',
    artUse: '올리브그린 천연 잉크 · 점토 보강 섬유 · 수제종이 섬유질',
    months: ['winter', 'winter', 'grow', 'grow', 'harvest', 'harvest', 'grow', 'grow', 'harvest', 'grow', 'winter', 'winter'],
    tip: '중부 노지 최강자. 5~6월 꽃 피기 직전 잎을 베어 그늘 건조 후 증류하면 향과 색소 모두 최상입니다.',
  },
  {
    id: 'c_mint',
    name: '박하 / 페퍼민트',
    zone: 'open_field',
    propagation: '봄 모종/뿌리 나누기 (방근판·독립 베드 필수)',
    harvestTarget: '6~9월 개화 직전 2~3회 연속 수확',
    artUse: '청량 에센셜 오일/하이드로졸 · 그린 톤 천연 염액',
    months: ['winter', 'winter', 'grow', 'sow', 'grow', 'harvest', 'harvest', 'harvest', 'harvest', 'grow', 'winter', 'winter'],
    tip: '한 번 심으면 매년 봄 폭발적으로 올라옵니다. 장마 전 1차, 초가을 2차 수확이 좋습니다.',
  },
  {
    id: 'c_agastache',
    name: '배초향 (방아)',
    zone: 'open_field',
    propagation: '4월 씨앗 직파 또는 모종 정식 (노지 월동)',
    harvestTarget: '7~9월 꽃대 올라올 때 (방향성 최고)',
    artUse: '한국적 스파이시 허브 오일 · 보라빛 꽃잎 수제종이 패턴',
    months: ['winter', 'winter', 'winter', 'sow', 'grow', 'grow', 'harvest', 'harvest', 'harvest', 'grow', 'winter', 'winter'],
    tip: '중부 노지에서 병충해 없이 잘 자라는 토종 아로마 허브! 벌·나비를 불러 정원 생태계도 살립니다.',
  },
  {
    id: 'c_marigold',
    name: '메리골드 (프렌치/아프리칸)',
    zone: 'open_field',
    propagation: '4월 파종 → 5월 서리 후 정식 (한해살이)',
    harvestTarget: '6~10월 내내 개화 꽃송이 수확',
    artUse: '선명한 황금·오렌지 천연 수채 잉크 · 점토 천연 안료',
    months: ['none', 'none', 'sow', 'sow', 'grow', 'harvest', 'harvest', 'harvest', 'harvest', 'harvest', 'none', 'none'],
    tip: '꽃을 딸수록 더 많이 피어납니다. 밭 가장자리에 심으면 토양 선충을 쫓는 천연 방제 역할까지 합니다.',
  },
  {
    id: 'c_celosia',
    name: '맨드라미',
    zone: 'open_field',
    propagation: '4~5월 파종·정식 (더위에 강함, 한해살이)',
    harvestTarget: '7~10월 짙은 붉은 꽃 수확',
    artUse: '강렬한 진홍·자주 천연 잉크(안토시아닌·베탈레인) · 수제종이 포인트',
    months: ['none', 'none', 'none', 'sow', 'grow', 'grow', 'harvest', 'harvest', 'harvest', 'harvest', 'none', 'none'],
    tip: '생추어리 천연 물감 팔레트에서 귀한 "레드/마젠타"를 책임지는 핵심 식물입니다.',
  },
  {
    id: 'c_chrysanthemum',
    name: '국화 (감국·산국)',
    zone: 'open_field',
    propagation: '4~5월 삽목·포기나누기 (중부 노지 월동)',
    harvestTarget: '10~11월 늦가을 만개 직전 꽃봉오리',
    artUse: '맑은 연황색 천연 물감 · 가을 아로마 하이드로졸',
    months: ['winter', 'winter', 'grow', 'sow', 'grow', 'grow', 'grow', 'grow', 'grow', 'harvest', 'harvest', 'winter'],
    tip: '다른 꽃들이 지는 10~11월에 수확할 수 있어 가을 작업 공백을 채워줍니다.',
  },
  {
    id: 'c_conifer',
    name: '소나무(적송) · 측백 · 편백',
    zone: 'open_field',
    propagation: '3~4월 묘목 식재 (북서측 방풍림 경계)',
    harvestTarget: '연중 전정 시 (특히 봄·가을 수지/피톤치드 풍부)',
    artUse: '피톤치드 증류 오일 · 거친 숲 결 수제종이 섬유질 · 웜 브라운 염액',
    months: ['winter', 'winter', 'sow', 'harvest', 'harvest', 'grow', 'grow', 'grow', 'harvest', 'harvest', 'winter', 'winter'],
    tip: '방풍림으로 심고 봄·가을 가지치기할 때 나오는 솔잎·잔가지를 모아 증류와 종이 섬유로 활용합니다.',
  },
  {
    id: 'c_rosemary',
    name: '로즈마리',
    zone: 'greenhouse',
    propagation: '봄·가을 삽목 (온실 사계절 생육)',
    harvestTarget: '연중 수시 전정 수확 (4~6월, 9~11월 최상)',
    artUse: '집중력 에센셜 오일 · 하이드로졸 · 우디 브라운 달임액',
    months: ['winter', 'winter', 'grow', 'harvest', 'harvest', 'harvest', 'grow', 'grow', 'harvest', 'harvest', 'harvest', 'winter'],
    tip: '온실 남측 건조 베드에 심어두면 한겨울에도 생잎을 수확해 작업실에 향기를 채울 수 있습니다.',
  },
  {
    id: 'c_lavender',
    name: '트루 라벤더',
    zone: 'greenhouse',
    propagation: '봄 모종 정식 · 삽목 (비가림·극배수 온실)',
    harvestTarget: '5~7월 꽃봉오리 50% 개화 시 수확',
    artUse: '표준 진정 오일/하이드로졸 · 건조 찌꺼기 스톤그레이 점토',
    months: ['winter', 'winter', 'grow', 'grow', 'harvest', 'harvest', 'harvest', 'grow', 'grow', 'grow', 'winter', 'winter'],
    tip: '여름 장마 습기에 약하므로 온실 환기팬과 마사토 배수층을 꼭 챙겨주세요.',
  },
  {
    id: 'c_thyme_sage',
    name: '타임 & 세이지',
    zone: 'greenhouse',
    propagation: '봄 파종·삽목 (로즈마리·라벤더와 같은 건조 구역)',
    harvestTarget: '4~10월 개화 전후 수시 수확',
    artUse: '항균 허브 하이드로졸 · 천연 방부 보조 · 허벌 텍스처 점토',
    months: ['winter', 'winter', 'sow', 'harvest', 'harvest', 'harvest', 'grow', 'grow', 'harvest', 'harvest', 'winter', 'winter'],
    tip: '로즈마리·라벤더와 물주기·햇빛 조건이 같아 온실 남측 베드에 함께 묶어 키우기 딱 좋습니다.',
  },
  {
    id: 'c_lemongrass',
    name: '레몬그라스',
    zone: 'greenhouse',
    propagation: '4~5월 포기나누기·모종 (추위에 약해 온실 월동)',
    harvestTarget: '6~10월 긴 잎 수시 베어 수확',
    artUse: '시트러스 허브 오일 · **최고급 긴 섬유질 수제종이 원료**',
    months: ['winter', 'winter', 'grow', 'sow', 'grow', 'harvest', 'harvest', 'harvest', 'harvest', 'harvest', 'winter', 'winter'],
    tip: '레몬그라스 잎은 길고 질긴 섬유질이 풍부해 증류 후 수제 종이 펄프에 섞으면 예술적인 결이 나옵니다!',
  },
  {
    id: 'c_geranium',
    name: '로즈 제라늄',
    zone: 'greenhouse',
    propagation: '연중 삽목 매우 쉬움 (서리 전 온실 월동)',
    harvestTarget: '4~10월 잎·줄기 수시 수확',
    artUse: '그린 로즈 에센셜 오일/하이드로졸 · 온실 천연 해충 기피',
    months: ['winter', 'winter', 'sow', 'harvest', 'harvest', 'harvest', 'harvest', 'grow', 'harvest', 'harvest', 'winter', 'winter'],
    tip: '온실 중앙부에 배치하면 진딧물 등 해충을 쫓아 다른 온실 허브들을 보호해 줍니다.',
  },
  {
    id: 'c_eucalyptus',
    name: '유칼립투스',
    zone: 'greenhouse',
    propagation: '봄 모종 → 온실 내 **독립 대형 화분** 격리',
    harvestTarget: '5~11월 가지치기 수시 수확',
    artUse: '청량 에센셜 오일 · **강력한 천연 오렌지/브라운 염료(타닌 풍부)**',
    months: ['winter', 'winter', 'grow', 'grow', 'harvest', 'harvest', 'harvest', 'harvest', 'harvest', 'harvest', 'harvest', 'winter'],
    tip: '타감작용이 강하므로 반드시 독립 화분에 키우고, 낙엽은 다른 밭이 아닌 염료·추출용으로 모아 쓰세요!',
  },
];
