import React, { useState } from 'react';
import { Calculator, Droplets, Leaf, Sparkles, Waves } from 'lucide-react';

type HydroSystemId = 'dwc' | 'coco_drip' | 'nft' | 'aquaponics';

interface HydroSystem {
  id: HydroSystemId;
  name: string;
  tagline: string;
  organicFit: '최상' | '우수' | '보통 (막힘 주의)';
  difficulty: '초보 추천' | '중급' | '고급';
  bestPlants: string[];
  costPerPortKrw: number;
  tankLitersPerPort: number;
  pros: string[];
  cons: string[];
  sanctuaryNote: string;
}

const HYDRO_SYSTEMS: Record<HydroSystemId, HydroSystem> = {
  dwc: {
    id: 'dwc',
    name: 'DWC (심층수경 / 부유식)',
    tagline: '양액 수조에 에어스톤으로 산소를 불어넣는 가장 안정적인 입문 방식',
    organicFit: '최상',
    difficulty: '초보 추천',
    bestPlants: ['박하/페퍼민트', '스위트/홀리 바질', '레몬밤', '배초향(방아)'],
    costPerPortKrw: 12000,
    tankLitersPerPort: 2.5,
    pros: [
      '배관이 없어 천연 유기 액비(바이오포닉스)를 써도 막힘 걱정이 거의 없음',
      '정전 시에도 물이 고여 있어 뿌리가 바로 마르지 않음',
      '구조가 단순해 자작(DIY) 및 청소·관리가 매우 쉬움',
    ],
    cons: [
      '여름철 온실 수온이 25°C 이상 올라가면 뿌리 무름 위험 (차광·단열 필수)',
      '에어펌프(기포기) 24시간 가동 필요 (전력 소모는 매우 작음)',
    ],
    sanctuaryNote:
      '생추어리 온실 1순위 추천! 박하·레몬밤·바질처럼 물을 좋아하는 아로마 허브를 흙 없이 깨끗하게 연중 수확하기 가장 좋습니다.',
  },
  coco_drip: {
    id: 'coco_drip',
    name: '코코피트·펄라이트 배지경 (저면/점적)',
    tagline: '코코넛 껍질 배지에 양액을 공급하는 반수경 방식 (큰 허브에 최적)',
    organicFit: '우수',
    difficulty: '초보 추천',
    bestPlants: ['레몬그라스', '로즈 제라늄', '배초향', '박하'],
    costPerPortKrw: 16000,
    tankLitersPerPort: 2.0,
    pros: [
      '코코피트는 100% 천연·생분해성 배지(사용 후 퇴비화 가능!)',
      '뿌리 지지력이 좋아 키가 큰 레몬그라스·제라늄도 흔들림 없이 재배',
      '미생물이 살기 좋아 천연 유기 액비 분해·흡수 효율이 높음',
    ],
    cons: [
      '점적 노즐 사용 시 유기 액비 찌꺼기 거름망(필터) 관리 필요',
    ],
    sanctuaryNote:
      '100% 생분해 철학과 완벽히 일치하는 배지(코코피트)를 쓰며, 뿌리가 큰 허브까지 수경으로 확장할 수 있습니다.',
  },
  nft: {
    id: 'nft',
    name: 'NFT (박막수경 / 수직 다단 파이프)',
    tagline: '경사진 파이프 바닥으로 얇은 양액 막을 순환시켜 좁은 공간 수확 극대화',
    organicFit: '보통 (막힘 주의)',
    difficulty: '중급',
    bestPlants: ['바질', '레몬밤', '애플민트', '파슬리/고수'],
    costPerPortKrw: 22000,
    tankLitersPerPort: 1.5,
    pros: [
      '3~4단 수직 랙으로 온실 바닥 면적을 최소한으로 사용',
      '뿌리가 공기와 물에 동시에 닿아 산소 공급과 성장 속도가 최상',
    ],
    cons: [
      '펌프 고장·정전 시 수 시간 내 뿌리가 마를 수 있음',
      '유기 액비 사용 시 파이프 슬러지/막힘 청소가 잦아 맑은 여과 액비 필수',
    ],
    sanctuaryNote:
      '온실 면적이 작을 때 수직 공간 활용에 좋지만, 유기 수경 목적이라면 DWC나 코코피트 배지경이 훨씬 관리가 편합니다.',
  },
  aquaponics: {
    id: 'aquaponics',
    name: '소형 아쿠아포닉스 (물고기 + 허브 순환)',
    tagline: '물고기 배설물 → 질산화 박테리아 → 허브 양분으로 이어지는 100% 천연 생태계',
    organicFit: '최상',
    difficulty: '고급',
    bestPlants: ['박하/민트', '바질', '레몬밤', '미나리/배초향'],
    costPerPortKrw: 38000,
    tankLitersPerPort: 6.0,
    pros: [
      '화학 비료 0%! 생추어리의 "완전 자연 순환" 철학에 가장 이상적인 시스템',
      '물 보충만 해주면 물과 양분이 계속 순환되어 물 사용량 90% 절감',
    ],
    cons: [
      '겨울철 온실 수온 유지(히터 또는 저온성 어종인 비단잉어·향어/금붕어 선택) 필요',
      '초기 3~4주 박테리아 사이클링 및 수질(암모니아·질산염) 안정화 학습 필요',
    ],
    sanctuaryNote:
      '1년 차에는 DWC로 수경 감각을 익힌 뒤, 2년 차 확장 프로젝트로 아쿠아포닉스 수조를 연결하는 단계적 접근을 추천합니다.',
  },
};

interface HydroPlantRow {
  name: string;
  fit: '수경 최상' | '수경 가능' | '토경(베드) 추천';
  ph: string;
  ec: string;
  oilTip: string;
}

const HYDRO_PLANTS: HydroPlantRow[] = [
  {
    name: '박하 / 페퍼민트',
    fit: '수경 최상',
    ph: '6.0 ~ 6.5',
    ec: '1.8 ~ 2.4',
    oilTip: '노지 침략성 걱정 0%! 수확 3일 전 광량↑·EC 살짝↑ 주면 멘톨 향이 훨씬 진해집니다.',
  },
  {
    name: '스위트 / 홀리 바질 (추가 추천)',
    fit: '수경 최상',
    ph: '5.5 ~ 6.5',
    ec: '1.2 ~ 1.8',
    oilTip: '수경재배 성장 속도 1위! 꽃대가 올라오기 직전 잎을 수확해야 정유와 향이 최상입니다.',
  },
  {
    name: '레몬밤 (추가 추천)',
    fit: '수경 최상',
    ph: '5.8 ~ 6.5',
    ec: '1.4 ~ 2.0',
    oilTip: '값비싼 멜리사 하이드로졸을 온실에서 직접 연중 증류할 수 있는 꿀 허브입니다.',
  },
  {
    name: '배초향 (방아)',
    fit: '수경 가능',
    ph: '6.0 ~ 6.5',
    ec: '1.5 ~ 2.0',
    oilTip: 'DWC·코코피트 모두 잘 자라며, 겨울철 온실 수경으로 사계절 한국적 허브 향을 확보합니다.',
  },
  {
    name: '레몬그라스',
    fit: '수경 가능',
    ph: '5.8 ~ 6.5',
    ec: '1.6 ~ 2.2',
    oilTip: '뿌리가 굵어 코코피트 배지경에 최적! 잎이 깨끗하게 자라 수제종이 섬유질로 바로 쓰기 좋습니다.',
  },
  {
    name: '로즈마리 · 라벤더 · 타임 · 세이지',
    fit: '토경(베드) 추천',
    ph: '6.5 ~ 7.2',
    ec: '1.0 ~ 1.4',
    oilTip: '건조·약알칼리 지중해성 허브는 수경보다 마사토 레이즈드 베드(토경)에서 에센셜 오일 함량이 훨씬 높습니다!',
  },
];

export const HydroponicsLab: React.FC = () => {
  const [systemId, setSystemId] = useState<HydroSystemId>('dwc');
  const [portCount, setPortCount] = useState<number>(36);

  const sys = HYDRO_SYSTEMS[systemId];
  const tankLiters = Math.round(portCount * sys.tankLitersPerPort);
  const estBudgetManwon = Math.round((portCount * sys.costPerPortKrw) / 10000);
  // Fresh leafy herb yield in hydroponics: roughly 45~70g/port/month once established
  const monthlyHarvestKg = Number(((portCount * 55) / 1000).toFixed(1));
  const rackFootprintPyeong = Math.max(0.8, Number((portCount / 24).toFixed(1)));

  return (
    <div>
      <div className="section-intro">
        <h2>수경재배 &amp; 바이오포닉스 랩 (온실 연계 설계)</h2>
        <p>
          온실 내 <strong>건조 허브 레이즈드 베드</strong>와 역할을 나누어, 물을 좋아하는 아로마 허브(박하·바질·레몬밤·배초향·레몬그라스)를 흙 없이 깨끗하게 사계절 수확하는 수경재배 설계실입니다.
        </p>
      </div>

      <div className="alert alert-info" style={{ marginBottom: 18 }}>
        <Leaf size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>생추어리 100% 천연 철학 × 수경재배 해법:</strong> 일반 합성 무기 양액 대신{' '}
          <strong>천연 유기 액비(바이오포닉스: 해조류·식물 발효 액비 + 미생물)</strong> 또는{' '}
          <strong>소형 아쿠아포닉스</strong>를 선택하면 제로케미컬 원칙을 지킬 수 있습니다. 또한 온실 내부 수경재배 랙은{' '}
          <strong>100% 순수 농업 시설</strong>이라 농지법 단속 리스크가 전혀 없습니다!
        </div>
      </div>

      {/* System Selector */}
      <div className="chip-row" style={{ marginBottom: 16 }}>
        {(Object.keys(HYDRO_SYSTEMS) as HydroSystemId[]).map((id) => (
          <button
            key={id}
            type="button"
            className={`chip ${systemId === id ? 'active' : ''}`}
            onClick={() => setSystemId(id)}
          >
            {HYDRO_SYSTEMS[id].name}
          </button>
        ))}
      </div>

      <div className="grid-2" style={{ marginBottom: 18 }}>
        {/* Left: Selected System Detail */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
            <div className="card-title" style={{ marginBottom: 0 }}>
              <Waves size={18} />
              {sys.name}
            </div>
            <div className="chip-row" style={{ gap: 4 }}>
              <span className="badge badge-safe">유기양액 호환: {sys.organicFit}</span>
              <span className="badge badge-warn">{sys.difficulty}</span>
            </div>
          </div>

          <p style={{ margin: '0 0 12px', fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
            {sys.tagline}
          </p>

          <div style={{ marginBottom: 12, fontSize: '0.84rem' }}>
            <strong>최적 추천 식물:</strong>{' '}
            {sys.bestPlants.map((p) => (
              <span key={p} className="badge badge-safe" style={{ marginRight: 4, marginBottom: 4 }}>
                {p}
              </span>
            ))}
          </div>

          <div className="grid-2" style={{ gap: 10, fontSize: '0.82rem', marginBottom: 12 }}>
            <div style={{ background: 'var(--sage)', padding: 10, borderRadius: 8 }}>
              <strong style={{ color: 'var(--moss)' }}>👍 장점</strong>
              <ul style={{ margin: '5px 0 0', paddingLeft: 16 }}>
                {sys.pros.map((p) => (
                  <li key={p} style={{ marginBottom: 3 }}>{p}</li>
                ))}
              </ul>
            </div>
            <div style={{ background: 'var(--clay-soft)', padding: 10, borderRadius: 8 }}>
              <strong style={{ color: '#823618' }}>⚠️ 주의점</strong>
              <ul style={{ margin: '5px 0 0', paddingLeft: 16 }}>
                {sys.cons.map((c) => (
                  <li key={c} style={{ marginBottom: 3 }}>{c}</li>
                ))}
              </ul>
            </div>
          </div>

          <div style={{ fontSize: '0.83rem', background: 'var(--surface-soft)', padding: 10, borderRadius: 8 }}>
            <strong>🏡 생추어리 적용 팁:</strong> {sys.sanctuaryNote}
          </div>
        </div>

        {/* Right: Rack Scale Simulator */}
        <div className="card">
          <div className="card-title">
            <Calculator size={18} />
            온실 수경재배 랙 규모 &amp; 수확량 시뮬레이터
          </div>

          <div className="field-group">
            <div className="field-label">
              <span>재배 포트(구멍) 수</span>
              <strong style={{ color: 'var(--moss)', fontSize: '1.05rem' }}>
                {portCount} 포트
              </strong>
            </div>
            <input
              type="range"
              min={12}
              max={120}
              step={6}
              value={portCount}
              onChange={(e) => setPortCount(Number(e.target.value))}
              className="range-slider"
            />
            <div className="chip-row" style={{ marginTop: 8 }}>
              {[18, 36, 60, 96].map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`chip ${portCount === n ? 'active' : ''}`}
                  onClick={() => setPortCount(n)}
                >
                  {n}포트
                </button>
              ))}
            </div>
          </div>

          <div className="grid-2" style={{ gap: 10, marginBottom: 14 }}>
            <div className="kpi-box highlight">
              <div className="kpi-label">예상 월간 생허브 수확량</div>
              <div className="kpi-value">약 {monthlyHarvestKg} kg / 월</div>
              <div className="kpi-sub">박하·바질·레몬밤 성체 기준 (추출·하이드로졸용)</div>
            </div>
            <div className="kpi-box">
              <div className="kpi-label">초기 DIY/세팅 추정 예산</div>
              <div className="kpi-value" style={{ color: 'var(--clay)' }}>
                약 {estBudgetManwon.toLocaleString()}만 원
              </div>
              <div className="kpi-sub">랙·베드·펌프·에어스톤·초기 자재 포함</div>
            </div>
            <div className="kpi-box">
              <div className="kpi-label">필요 양액 탱크 용량</div>
              <div className="kpi-value" style={{ fontSize: '1.1rem' }}>
                약 {tankLiters} L
              </div>
              <div className="kpi-sub">차광 뚜껑 필수 (녹조·이끼 방지)</div>
            </div>
            <div className="kpi-box">
              <div className="kpi-label">온실 내 차지 바닥 면적</div>
              <div className="kpi-value" style={{ fontSize: '1.1rem' }}>
                약 {rackFootprintPyeong} 평
              </div>
              <div className="kpi-sub">2단 랙 기준 · 남중/남동 측 배치</div>
            </div>
          </div>

          <div className="alert alert-warn" style={{ marginBottom: 0 }}>
            <Sparkles size={16} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>아로마 오일 함량 끌어올리는 수경 비밀 팁:</strong> 수경 허브는 잎이 크고 부드럽지만 수분 함량이 높습니다.{' '}
              <strong>수확 2~3일 전 양액 EC를 살짝 높이거나 햇빛을 강하게</strong> 쬐어 가벼운 삼투 스트레스를 주면 에센셜 오일(정유) 농도가 눈에 띄게 올라갑니다!
            </div>
          </div>
        </div>
      </div>

      {/* Plant Fit Matrix */}
      <div className="card">
        <div className="card-title">
          <Droplets size={18} />
          아로마 식물별 수경재배 vs 토경(레이즈드 베드) 적합도 &amp; 관리 기준
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="clean-table" style={{ minWidth: 720 }}>
            <thead>
              <tr>
                <th>식물</th>
                <th>권장 재배 방식</th>
                <th>적정 pH</th>
                <th>적정 EC (mS/cm)</th>
                <th>아로마 수경 관리 팁</th>
              </tr>
            </thead>
            <tbody>
              {HYDRO_PLANTS.map((row) => (
                <tr key={row.name}>
                  <td><strong>{row.name}</strong></td>
                  <td>
                    <span
                      className={`badge ${
                        row.fit === '수경 최상'
                          ? 'badge-safe'
                          : row.fit === '수경 가능'
                          ? 'badge-warn'
                          : 'badge-danger'
                      }`}
                    >
                      {row.fit}
                    </span>
                  </td>
                  <td>{row.ph}</td>
                  <td>{row.ec}</td>
                  <td style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>{row.oilTip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
