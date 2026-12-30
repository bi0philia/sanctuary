export type VisionCategory =
  | 'shelter'
  | 'greenhouse'
  | 'garden_bed'
  | 'art_materials'
  | 'mood';

export interface VisionPin {
  id: string;
  category: VisionCategory;
  titleKo: string;
  pinUrl: string;
  imageUrl: string;
  fallbackImageUrl: string;
  applyPoint: string;
  isCustom?: boolean;
}

export const VISION_CATEGORY_LABELS: Record<
  VisionCategory,
  { label: string; emoji: string }
> = {
  shelter: { label: '10평 쉼터 · 아틀리에', emoji: '🏡' },
  greenhouse: { label: '온실 · 허브 건조 · 작업대', emoji: '🌿' },
  garden_bed: { label: '정원 · 툇마루 · 조경', emoji: '🪨' },
  art_materials: { label: '아포테카리 · 천연 공예', emoji: '🧪' },
  mood: { label: '빛 · 목재 · 와비사비 무드', emoji: '☀️' },
};

const toHiRes = (url236: string) => url236.replace('/236x/', '/736x/');

const RAW_CHAM_PINS: (Omit<VisionPin, 'imageUrl' | 'fallbackImageUrl'> & {
  thumb236: string;
})[] = [
  // Shelter / Atelier
  {
    id: 'cham_01',
    category: 'shelter',
    titleKo: '다크 우드 서까래 & 실내 수목 아틀리에',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624768084/',
    thumb236: 'https://i.pinimg.com/236x/e7/00/a5/e700a53ac6281f2def6f9405f7d97f65.jpg',
    applyPoint: '10평 쉼터 건식 존: 각도 조절 목재 작업대 + 짙은 목재 프레임과 린넨 휴식 공간 배치 참고',
  },
  {
    id: 'cham_02',
    category: 'shelter',
    titleKo: '식물에 둘러싸인 목재 이젤 작업실',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624768083/',
    thumb236: 'https://i.pinimg.com/236x/bb/97/9e/bb979e912cb9c43b00c9f5211bf268c0.jpg',
    applyPoint: '높은 천장감(박공/경사 지붕) + 벽면 브래킷 조명 + 건식 드로잉 존 분위기',
  },
  {
    id: 'cham_03',
    category: 'shelter',
    titleKo: '자연 암반·노출 바닥의 고요한 서재 쉼터',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624768086/',
    thumb236: 'https://i.pinimg.com/236x/db/53/5c/db535cbe25bbeafb241468f91b8c285a.jpg',
    applyPoint: '1인 고립·몰입 감각과 벽면 책장(아카이브 선반) + 외부 풍경 개방감',
  },
  {
    id: 'cham_04',
    category: 'shelter',
    titleKo: '우드 패널링 & 통창 식물 서재',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624768074/',
    thumb236: 'https://i.pinimg.com/236x/ce/30/c6/ce30c66f95c8e515fd8da9977d4cf968.jpg',
    applyPoint: '벽면 전체를 활용한 수직 아카이브 선반 + 남향 큰 창 채광',
  },
  {
    id: 'cham_05',
    category: 'shelter',
    titleKo: '산세를 바라보는 개방형 목재 다실 데크',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624768089/',
    thumb236: 'https://i.pinimg.com/236x/d2/4c/02/d24c0284a99da8aaca1482f7afa5f219.jpg',
    applyPoint: '10평 쉼터 전면 데크(허용 면적 내) 확장 및 1인 사색 공간 영감',
  },
  {
    id: 'cham_06',
    category: 'shelter',
    titleKo: '정원과 이어지는 햇살 가득 재팬디 쉼터',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624763905/',
    thumb236: 'https://i.pinimg.com/236x/8b/54/3c/8b543c6b1f3ac43bc715019daf9f4061.jpg',
    applyPoint: '한지 조명 + 낮은 원목 테이블 + 남향 꽃밭으로 바로 이어지는 통창 동선',
  },
  {
    id: 'cham_07',
    category: 'shelter',
    titleKo: '흙미장 벽과 오후 햇살 창가 벤치',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624763892/',
    thumb236: 'https://i.pinimg.com/236x/84/10/af/8410afe573746761e7333f38587799ae.jpg',
    applyPoint: '친환경 황토/석회 미장(제로케미컬 마감) + 넓은 창가 벤치 수납',
  },

  // Greenhouse & Drying
  {
    id: 'cham_08',
    category: 'greenhouse',
    titleKo: '허브 다발이 매달린 철제·유리 온실 작업대',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624768067/',
    thumb236: 'https://i.pinimg.com/236x/e9/bc/c0/e9bcc02b8f99f7a0892e2d63f447c7b6.jpg',
    applyPoint: '생추어리 온실의 완벽한 롤모델! 천장 행잉 허브 건조 + 원목 간이 작업대 + 절구',
  },
  {
    id: 'cham_09',
    category: 'greenhouse',
    titleKo: '격자 창 온실의 추출 플라스크 & 식물 표본 작업대',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624768065/',
    thumb236: 'https://i.pinimg.com/236x/f5/dd/a9/f5dda9a864fa8ae1f5eb1ce43e4d317e.jpg',
    applyPoint: '온실 북측 작업대 구성: 식물 표본·유리병·전처리 도구의 동선과 채광 배치',
  },
  {
    id: 'cham_10',
    category: 'greenhouse',
    titleKo: '햇살 드는 유리온실 허브 건조 & 막자사발 코너',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624768061/',
    thumb236: 'https://i.pinimg.com/236x/d2/f8/39/d2f839680c61712813a88d1484c2b2ad.jpg',
    applyPoint: '천장 행잉 건조대 아래로 분쇄·건조 찌꺼기 처리 스테이션 배치',
  },
  {
    id: 'cham_11',
    category: 'greenhouse',
    titleKo: '식물 침출 유리병이 늘어선 온실 창가 선반',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624768063/',
    thumb236: 'https://i.pinimg.com/236x/79/d4/d7/79d4d789fc6d8cca3ce02656ef5ac188.jpg',
    applyPoint: '인퓨즈드 오일·천연 꽃 염액 침출 병을 자연광으로 관리하는 선반 아이디어',
  },

  // Garden & Landscaping
  {
    id: 'cham_12',
    category: 'garden_bed',
    titleKo: '이끼 바위와 수변 목재 데크 정원',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624763890/',
    thumb236: 'https://i.pinimg.com/236x/4d/97/0c/4d970c5a57c66e25366748ef58307d4f.jpg',
    applyPoint: '비포장 자연석·목재 데크 조경으로 농지 훼손 없이 아늑한 야외 쉼터 조성',
  },
  {
    id: 'cham_13',
    category: 'garden_bed',
    titleKo: '아침 햇살이 드는 툇마루(엔가와) & 이끼 정원',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624763903/',
    thumb236: 'https://i.pinimg.com/236x/10/00/f1/1000f1239fc9e6b755790a21a8723111.jpg',
    applyPoint: '쉼터 외부 툇마루와 쇄석·디딤돌 경계 마감 (실내외 자연스러운 전이)',
  },
  {
    id: 'cham_14',
    category: 'garden_bed',
    titleKo: '코너 창으로 대나무·돌 정원을 담은 젠 공간',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624768092/',
    thumb236: 'https://i.pinimg.com/236x/f4/16/dd/f416dd7b5819870df78c248ad56e9499.jpg',
    applyPoint: '쉼터 습식 존 코너 창문 너머로 초록 식재를 프레임처럼 끌어들이는 배치',
  },
  {
    id: 'cham_15',
    category: 'garden_bed',
    titleKo: '고목 그늘 아래 돌 바닥 야외 티 테이블',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624768075/',
    thumb236: 'https://i.pinimg.com/236x/77/c7/9f/77c79fd8a92cdf49cb04ebd62b1d30a8.jpg',
    applyPoint: '방풍림 그늘 아래 배치할 소박한 야외 휴식·스케치 테이블',
  },
  {
    id: 'cham_16',
    category: 'garden_bed',
    titleKo: '숲을 마주한 돌 툇마루와 도자기 다기',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624768079/',
    thumb236: 'https://i.pinimg.com/236x/ba/c7/dc/bac7dc7864097ec166ae5c078c83a3dc.jpg',
    applyPoint: '작업 후 수확한 허브티를 마시며 쉼을 얻는 생추어리의 본질적 장면',
  },
  {
    id: 'cham_17',
    category: 'garden_bed',
    titleKo: '중정 정원으로 열리는 목재 출입구 & 석재 화분',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624763897/',
    thumb236: 'https://i.pinimg.com/236x/10/86/9f/10869fb83831780b1cf73598ba3d50ed.jpg',
    applyPoint: '쉼터에서 온실·노지 정원으로 나가는 문턱 디자인 및 대형 토분/석재 화분 배치',
  },

  // Apothecary & Natural Craft Materials
  {
    id: 'cham_18',
    category: 'art_materials',
    titleKo: '고재 위 갈색 차광병·로즈마리·나무껍질 아포테카리',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624768094/',
    thumb236: 'https://i.pinimg.com/236x/df/d3/a5/dfd3a5e2a27b90fcd0cd6ac641c19519.jpg',
    applyPoint: '추출한 천연 오일·식물 잉크의 차광 유리병 아카이빙 및 자연 소재 패키징 톤',
  },
  {
    id: 'cham_19',
    category: 'art_materials',
    titleKo: '원목 트레이 위 아로마 오일·건조 꽃·식물 도감 테이블',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624768062/',
    thumb236: 'https://i.pinimg.com/236x/57/20/3a/57203a621697b10d0d7df2c3a1b8ce00.jpg',
    applyPoint: '건식 작업대 위 오일·건조 원물·레시피 노트 정리 방식',
  },
  {
    id: 'cham_20',
    category: 'art_materials',
    titleKo: '미니멀 선반 위 스포이드 추출액 & 식물 표본 아카이브',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624768059/',
    thumb236: 'https://i.pinimg.com/236x/73/9e/83/739e838a6f965cb8492c47d26cf7aa7d.jpg',
    applyPoint: '쉼터 건조·아카이브 존: 계절별 추출 오일과 식물 잉크 색상을 연대기순 진열',
  },
  {
    id: 'cham_21',
    category: 'art_materials',
    titleKo: '대나무 발 옆 수제 도기·화병과 자연 채광',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624768057/',
    thumb236: 'https://i.pinimg.com/236x/f2/29/45/f229455b9ca6084e55dd55be3834c100.jpg',
    applyPoint: '황토/백토 기반 100% 천연 점토 오브제의 질감·색감 목표 레퍼런스',
  },
  {
    id: 'cham_22',
    category: 'art_materials',
    titleKo: '어스 톤 매트 세라믹 오브제 & 포레스트 그린 직물',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624763899/',
    thumb236: 'https://i.pinimg.com/236x/bd/9c/78/bd9c78c5e5474e6882df0a08a93b9c8e.jpg',
    applyPoint: '무유약·매트 어스 톤 오브제 + 천연 염색 광목/리넨 바탕재 색채 팔레트',
  },

  // Light, Timber & Wabi-Sabi Mood
  {
    id: 'cham_23',
    category: 'mood',
    titleKo: '석회 미장 벽에 떨어지는 나뭇잎 그림자',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624763908/',
    thumb236: 'https://i.pinimg.com/236x/83/1e/c9/831ec9bdaf954226fcbb3ce2892553ed.jpg',
    applyPoint: '인공 장식을 비우고 자연광과 식물 그림자 자체가 인테리어가 되는 쉼터 벽면',
  },
  {
    id: 'cham_24',
    category: 'mood',
    titleKo: '황마 러너와 목재 패널의 긴 창가 복도',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624763902/',
    thumb236: 'https://i.pinimg.com/236x/d6/c6/75/d6c675eb2a1ab93a24d1fca87a65ae73.jpg',
    applyPoint: '100% 생분해 천연 소재(황마·무도장 목재·토기) 바닥·벽 마감 조합',
  },
  {
    id: 'cham_25',
    category: 'mood',
    titleKo: '황금빛 노을이 스며드는 삼나무 갤러리 복도',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624763904/',
    thumb236: 'https://i.pinimg.com/236x/7a/8d/92/7a8d9295f64f1f8ad73df23d5b8fcd86.jpg',
    applyPoint: '무방부 국산 삼나무/낙엽송 루버 마감의 따뜻한 색온도 참고',
  },
  {
    id: 'cham_26',
    category: 'mood',
    titleKo: '린넨 커튼과 원목 벤치가 있는 햇살 공간',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624763895/',
    thumb236: 'https://i.pinimg.com/236x/aa/59/ff/aa59fffcdbe230c233caf821b11661fd.jpg',
    applyPoint: '쉼터 남향 창에 순면/린넨 커튼으로 부드러운 확산광(드로잉·안료 작업 최적) 확보',
  },
  {
    id: 'cham_27',
    category: 'mood',
    titleKo: '라이브 엣지 원목 테이블과 날것의 물성',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624763889/',
    thumb236: 'https://i.pinimg.com/236x/77/2a/7d/772a7d0fdc4fe5e95a14c1528dd23ae8.jpg',
    applyPoint: '합성 코팅 없는 자연 목재·돌의 질감 대비',
  },
  {
    id: 'cham_28',
    category: 'mood',
    titleKo: '대나무 발 사이로 스미는 오후의 와비사비 빛',
    pinUrl: 'https://kr.pinterest.com/pin/52846995624763891/',
    thumb236: 'https://i.pinimg.com/236x/ab/68/61/ab6861e3acd18408f8c14ee1b47bcc86.jpg',
    applyPoint: '여름철 쉼터·온실 서향 직사광선을 자연스럽게 거르는 대나무 발 차광 아이디어',
  },
];

export const INITIAL_VISION_PINS: VisionPin[] = RAW_CHAM_PINS.map((p) => ({
  id: p.id,
  category: p.category,
  titleKo: p.titleKo,
  pinUrl: p.pinUrl,
  imageUrl: toHiRes(p.thumb236),
  fallbackImageUrl: p.thumb236,
  applyPoint: p.applyPoint,
}));

export const GAP_SEARCH_SUGGESTIONS: {
  title: string;
  reason: string;
  searchUrl: string;
}[] = [
  {
    title: '탄화목(야키스기) · 자연석 레이즈드 베드',
    reason: '참(CHAM) 보드에 아직 없는 실무 조경 레퍼런스 — 방부목 없이 배수 베드 만들기',
    searchUrl: 'https://kr.pinterest.com/search/pins/?q=shou%20sugi%20ban%20raised%20herb%20garden%20bed',
  },
  {
    title: '온실 DWC 수경재배 허브 랙',
    reason: '박하·바질·레몬밤 사계절 온실 수경 랙의 미관·배치 레퍼런스 보강',
    searchUrl: 'https://kr.pinterest.com/search/pins/?q=greenhouse%20hydroponic%20herb%20rack%20diy',
  },
  {
    title: '천연 식물 잉크 연마 & 수제종이 공방',
    reason: '유리판 뮬러·아라비아검 잉크·식물 섬유질 한지 제작 실제 세팅 참고',
    searchUrl: 'https://kr.pinterest.com/search/pins/?q=botanical%20ink%20making%20natural%20pigment%20studio',
  },
  {
    title: '한국 10평 농촌체류형 쉼터 실제 시공',
    reason: '국내 법규·단열·정화조 기준에 맞는 실물 10평 모듈러 내부 배치 확인',
    searchUrl: 'https://kr.pinterest.com/search/pins/?q=%EB%86%8D%EC%B4%8C%EC%B2%B4%EB%A5%98%ED%98%95%20%EC%89%BC%ED%84%B0%2010%ED%8F%89%20%EC%9E%91%EC%97%85%EC%8B%A4',
  },
];
