import React, { useState } from 'react';
import { Calculator, Calendar } from 'lucide-react';

const formatManwon = (manwon: number) => {
  if (manwon >= 10000) {
    const eok = Math.floor(manwon / 10000);
    const rest = Math.round(manwon % 10000);
    return rest > 0 ? `${eok}억 ${rest.toLocaleString()}만 원` : `${eok}억 원`;
  }
  return `${Math.round(manwon).toLocaleString()}만 원`;
};

const MILESTONES = [
  {
    step: 'Phase 1 · 토지 탐색 & 법적 검증',
    period: '2026 겨울 ~ 2027 초봄',
    tasks: [
      '중부 지방 계획관리·생산관리·그린벨트 매물 임장 (최소 5~10필지 비교)',
      '토지이음 규제 확인 + 지자체 담당자 쉼터/온실 가능 여부 직접 확인',
      '전기 인입 거리(전봇대 위치)·지하수/상수도·현황도로 폭 실측',
    ],
  },
  {
    step: 'Phase 2 · 토지 매입 & 기반공사',
    period: '2027 봄',
    tasks: [
      '토지 잔금 및 소유권 이전, 농지취득자격증명 발급',
      '전기 인입(5kW+ 권장), 관정/수도, 정화조, 배수 및 진입로 쇄석 정비',
      '북서측 방풍림(적송·측백·편백) 및 쑥·박하 방근 격리 베드 조성',
    ],
  },
  {
    step: 'Phase 3 · 2채 집중형 시설 설치',
    period: '2027 늦봄 ~ 초여름',
    tasks: [
      '농촌체류형 쉼터(10평) 설치 + 습식(증류기·싱크·환기) / 건식 / 제습 아카이브 분리',
      '농업용 온실(20~30평, 비포장 투수 바닥) 설치 + 건조대·도구 선반 세팅',
      '노지 꽃·허브(배초향·메리골드·맨드라미·국화) & 온실 허브 정식',
    ],
  },
  {
    step: 'Phase 4 · 첫 수확, 증류 & 생분해 작업 시작',
    period: '2027 여름 ~ 가을',
    tasks: [
      '첫 아로마 증류(오일·하이드로졸) 및 잔여물 천연 잉크·점토·수제종이 테스트',
      '온실 첫 겨울 월동 점검 및 사계절 생산 사이클 정착',
    ],
  },
];

export const BudgetPlanner: React.FC = () => {
  // All amounts in 만원 (10,000 KRW) for intuitive Korean real-estate budgeting
  const [landPyeong, setLandPyeong] = useState(250);
  const [pricePerPyeong, setPricePerPyeong] = useState(35); // 35만원/평
  const [infraCost, setInfraCost] = useState(1200); // 전기·관정·정화조·배수
  const [shelterCost, setShelterCost] = useState(3800); // 10평 체류형 쉼터 + 내부 설비
  const [greenhouseCost, setGreenhouseCost] = useState(1400); // 25평 농업용 온실 + 건조대
  const [equipmentPlantsCost, setEquipmentPlantsCost] = useState(600); // 증류기·묘목·방근판·농기구
  const [contingencyPct, setContingencyPct] = useState(10);

  const landTotal = landPyeong * pricePerPyeong;
  const taxAndBrokerage = Math.round(landTotal * 0.045); // 농지 취득세·중개보수·법무사 대략 4.5%
  const subtotal =
    landTotal +
    taxAndBrokerage +
    infraCost +
    shelterCost +
    greenhouseCost +
    equipmentPlantsCost;
  const contingency = Math.round(subtotal * (contingencyPct / 100));
  const grandTotal = subtotal + contingency;

  return (
    <div>
      <div className="section-intro">
        <h2>생추어리 자금 계획 (예산 시뮬레이터) &amp; 구축 타임라인</h2>
        <p>
          토지 매입부터 기반공사, 2채 집중형 시설(쉼터+온실), 초기 추출·재배 설비까지 전체 자금 규모를 만원 단위로 시뮬레이션합니다.
        </p>
      </div>

      <div className="grid-2-wide">
        {/* Left: Budget Inputs & Breakdown */}
        <div className="card">
          <div className="card-title">
            <Calculator size={18} />
            항목별 예상 예산 입력 (단위: 만 원)
          </div>

          <div className="grid-2" style={{ gap: 12 }}>
            <div className="field-group">
              <label className="field-label">토지 면적 (평)</label>
              <input
                type="number"
                className="input"
                value={landPyeong}
                onChange={(e) => setLandPyeong(Math.max(10, Number(e.target.value)))}
              />
            </div>
            <div className="field-group">
              <label className="field-label">평당 토지가 (만 원)</label>
              <input
                type="number"
                className="input"
                value={pricePerPyeong}
                onChange={(e) => setPricePerPyeong(Math.max(1, Number(e.target.value)))}
              />
            </div>
            <div className="field-group">
              <label className="field-label">기반공사 (전기·관정·정화조·배수)</label>
              <input
                type="number"
                className="input"
                value={infraCost}
                onChange={(e) => setInfraCost(Math.max(0, Number(e.target.value)))}
              />
            </div>
            <div className="field-group">
              <label className="field-label">농촌체류형 쉼터 10평 + 내부 설비</label>
              <input
                type="number"
                className="input"
                value={shelterCost}
                onChange={(e) => setShelterCost(Math.max(0, Number(e.target.value)))}
              />
            </div>
            <div className="field-group">
              <label className="field-label">농업용 온실 (20~30평 + 건조·선반)</label>
              <input
                type="number"
                className="input"
                value={greenhouseCost}
                onChange={(e) => setGreenhouseCost(Math.max(0, Number(e.target.value)))}
              />
            </div>
            <div className="field-group">
              <label className="field-label">증류기·묘목·방근판·작업 도구</label>
              <input
                type="number"
                className="input"
                value={equipmentPlantsCost}
                onChange={(e) => setEquipmentPlantsCost(Math.max(0, Number(e.target.value)))}
              />
            </div>
          </div>

          <div className="field-group">
            <div className="field-label">
              <span>예비비 비율 (토목 변수·추가 자재 대비)</span>
              <strong>{contingencyPct}%</strong>
            </div>
            <input
              type="range"
              min={5}
              max={20}
              value={contingencyPct}
              onChange={(e) => setContingencyPct(Number(e.target.value))}
              className="range-slider"
            />
          </div>

          <div className="grid-3" style={{ gap: 10, marginBottom: 14 }}>
            <div className="kpi-box">
              <div className="kpi-label">토지 + 부대비용(4.5%)</div>
              <div className="kpi-value" style={{ fontSize: '1.1rem' }}>
                {formatManwon(landTotal + taxAndBrokerage)}
              </div>
              <div className="kpi-sub">토지 {formatManwon(landTotal)}</div>
            </div>
            <div className="kpi-box">
              <div className="kpi-label">시설·기반·설비 합계</div>
              <div className="kpi-value" style={{ fontSize: '1.1rem' }}>
                {formatManwon(infraCost + shelterCost + greenhouseCost + equipmentPlantsCost)}
              </div>
              <div className="kpi-sub">예비비 {formatManwon(contingency)} 별도</div>
            </div>
            <div className="kpi-box highlight">
              <div className="kpi-label">총 예상 소요 자금</div>
              <div className="kpi-value" style={{ fontSize: '1.15rem' }}>
                {formatManwon(grandTotal)}
              </div>
              <div className="kpi-sub">예비비 {contingencyPct}% 포함</div>
            </div>
          </div>
        </div>

        {/* Right: Roadmap Timeline */}
        <div className="card">
          <div className="card-title">
            <Calendar size={18} />
            2026~2027 생추어리 구축 마일스톤
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {MILESTONES.map((m) => (
              <div
                key={m.step}
                style={{
                  padding: 12,
                  borderRadius: 10,
                  background: 'var(--surface-soft)',
                  border: '1px solid var(--border)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, flexWrap: 'wrap', gap: 6 }}>
                  <strong style={{ color: 'var(--moss)', fontSize: '0.92rem' }}>
                    {m.step}
                  </strong>
                  <span className="badge badge-warn">{m.period}</span>
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.83rem', color: 'var(--ink)' }}>
                  {m.tasks.map((t) => (
                    <li key={t} style={{ marginBottom: 3 }}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
