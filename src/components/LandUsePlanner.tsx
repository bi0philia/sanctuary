import React, { useState } from 'react';
import {
  Compass,
  Eye,
  Home,
  Layers,
  Route,
  Wind,
} from 'lucide-react';
import { SITE_ZONES } from '../data/sanctuaryData';

export const LandUsePlanner: React.FC = () => {
  const [landPyeong, setLandPyeong] = useState<number>(250);
  const [selectedZoneId, setSelectedZoneId] = useState<string>('shelter');
  const [showFlow, setShowFlow] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'site' | 'shelter' | 'greenhouse'>('site');

  const selectedZone = SITE_ZONES[selectedZoneId] ?? SITE_ZONES.shelter;
  const landSqm = Math.round(landPyeong * 3.3058);
  const isCompact = landPyeong <= 110;
  const greenhousePyeong = isCompact
    ? Math.max(10, Math.round(landPyeong * 0.14))
    : Math.min(35, Math.max(15, Math.round(landPyeong * 0.11)));
  const shelterPyeong = 10;
  const openFieldPyeong = Math.max(
    15,
    landPyeong - shelterPyeong - greenhousePyeong - Math.round(landPyeong * (isCompact ? 0.28 : 0.22))
  );

  return (
    <div>
      <div className="section-intro">
        <h2>토지 배치 (Land-Use) &amp; 2채 집중형 작업 동선 시뮬레이터</h2>
        <p>
          <strong>농촌체류형 쉼터(10평) + 넉넉한 농업용 온실</strong> 2채 집중형으로 창고 단속 리스크를 없애고, 타감작용 격리·북서풍 차단·최단 작업 동선을 한 번에 설계한 배치도입니다. 구역을 클릭해 상세 설계를 확인하세요.
        </p>
      </div>

      {/* Top Controls */}
      <div className="card" style={{ marginBottom: 18, padding: 16 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 14,
          }}
        >
          <div style={{ flex: '1 1 260px' }}>
            <div className="field-label" style={{ marginBottom: 4 }}>
              <span>검토 중인 토지 면적</span>
              <strong style={{ color: 'var(--moss)' }}>
                {landPyeong}평 (약 {landSqm.toLocaleString()}㎡)
              </strong>
            </div>
            <input
              type="range"
              min={60}
              max={500}
              step={10}
              value={landPyeong}
              onChange={(e) => setLandPyeong(Number(e.target.value))}
              className="range-slider"
            />
          </div>

          <div className="chip-row">
            {[60, 80, 100, 150, 200, 300].map((p) => (
              <button
                key={p}
                type="button"
                className={`chip ${landPyeong === p ? 'active' : ''}`}
                onClick={() => setLandPyeong(p)}
              >
                {p}평
              </button>
            ))}
          </div>

          <div className="chip-row">
            <button
              type="button"
              className={`chip ${viewMode === 'site' ? 'active' : ''}`}
              onClick={() => setViewMode('site')}
            >
              🗺️ 전체 토지 배치도
            </button>
            <button
              type="button"
              className={`chip ${viewMode === 'shelter' ? 'active' : ''}`}
              onClick={() => {
                setViewMode('shelter');
                setSelectedZoneId('shelter');
              }}
            >
              <Home size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              10평 쉼터 내부 도면
            </button>
            <button
              type="button"
              className={`chip ${viewMode === 'greenhouse' ? 'active' : ''}`}
              onClick={() => {
                setViewMode('greenhouse');
                setSelectedZoneId('greenhouse');
              }}
            >
              🌿 온실 내부 도면
            </button>
            {viewMode === 'site' && (
              <button
                type="button"
                className={`chip ${showFlow ? 'active' : ''}`}
                onClick={() => setShowFlow((v) => !v)}
              >
                <Route size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                동선 {showFlow ? 'ON' : 'OFF'}
              </button>
            )}
          </div>
        </div>

        <div className="grid-3" style={{ marginTop: 12 }}>
          <div className="kpi-box" style={{ padding: 10 }}>
            <div className="kpi-label">농촌체류형 쉼터 (고정 상한)</div>
            <div style={{ fontWeight: 700, color: 'var(--moss)' }}>
              10평 (33㎡ 이하 · 주택 수 미포함)
            </div>
          </div>
          <div className="kpi-box" style={{ padding: 10 }}>
            <div className="kpi-label">권장 농업용 온실 (재배+건조+보관)</div>
            <div style={{ fontWeight: 700, color: 'var(--moss)' }}>
              약 {greenhousePyeong}평 ({Math.round(greenhousePyeong * 3.3)}㎡)
            </div>
          </div>
          <div className="kpi-box" style={{ padding: 10 }}>
            <div className="kpi-label">노지 재배·방풍림·순환 정원</div>
            <div style={{ fontWeight: 700, color: 'var(--moss)' }}>
              약 {openFieldPyeong}평+ ({isCompact ? '컴팩트 집약 배치' : '타감 격리 배치'})
            </div>
          </div>
        </div>

        {isCompact && (
          <div className="alert alert-warn" style={{ marginTop: 12, marginBottom: 0 }}>
            <div>
              <strong>📦 {landPyeong}평 소형 토지 컴팩트 전략 자동 적용:</strong> 110평 이하에서는 큰 교목(적송·편백)이 그늘과 타감작용으로 밭을 잡아먹으므로{' '}
              <strong>① 교목 방풍림 대신 좁은 측백 생울타리 + 온실 북측 배치로 바람막이 겸용</strong>,{' '}
              <strong>② 온실 {greenhousePyeong}평 내부에 수직 DWC 수경재배 랙 비중 확대</strong>,{' '}
              <strong>③ 쑥·박하는 대형 독립 화분/소형 방근 베드로 집약</strong>하는 구성이 최적입니다.
            </div>
          </div>
        )}
      </div>

      <div className="grid-2-wide">
        {/* Left: Interactive Blueprint SVG */}
        <div className="card">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 10,
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            <div className="card-title" style={{ marginBottom: 0 }}>
              <Layers size={18} />
              {viewMode === 'shelter'
                ? '농촌체류형 쉼터 (10평 / 33㎡) 내부 구역 분리도'
                : viewMode === 'greenhouse'
                ? `농업용 온실 (약 ${greenhousePyeong}평 · 비포장 바닥) 내부 식물·시설 배치도`
                : '생추어리 토지 배치 마스터플랜 (남향 기준)'}
            </div>
            <span className="badge badge-safe">
              <Compass size={12} /> 상단: 북(N) / 하단: 남(S · 일조)
            </span>
          </div>

          <div className="blueprint-box">
            {viewMode === 'shelter' ? (
              <svg
                viewBox="0 0 640 380"
                width="100%"
                style={{ display: 'block' }}
                aria-label="10평 쉼터 내부 구역 분리도"
              >
                <rect x="20" y="20" width="600" height="340" rx="12" fill="#fffdf8" stroke="#263d30" strokeWidth="3" />

                {/* Wet Zone */}
                <rect x="35" y="35" width="185" height="310" rx="8" fill="#e2eff0" stroke="#2e6f73" strokeWidth="2" />
                <text x="127" y="65" textAnchor="middle" fontWeight="700" fontSize="14" fill="#1e4e52">
                  ① 습식 존 (약 3평)
                </text>
                <text x="127" y="88" textAnchor="middle" fontSize="11" fill="#3a6366">
                  아로마 증류기 · 세척 싱크
                </text>
                <rect x="52" y="108" width="150" height="58" rx="6" fill="#ffffff" stroke="#6aa5a9" />
                <text x="127" y="133" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1e4e52">
                  증류기 작업대 + 환기후드
                </text>
                <text x="127" y="150" textAnchor="middle" fontSize="10" fill="#527477">
                  전용 20A 콘센트 (계약전력 확인)
                </text>
                <rect x="52" y="182" width="150" height="62" rx="6" fill="#ffffff" stroke="#6aa5a9" />
                <text x="127" y="208" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1e4e52">
                  깊은 스텐 싱크 &amp; 펄프 수조
                </text>
                <text x="127" y="226" textAnchor="middle" fontSize="10" fill="#527477">
                  거름망 배수 · 방수 바닥
                </text>
                <rect x="52" y="260" width="150" height="65" rx="6" fill="#d4e6e8" stroke="#6aa5a9" strokeDasharray="4 3" />
                <text x="127" y="288" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1e4e52">
                  간이 화장실 / 정화조 연결
                </text>
                <text x="127" y="306" textAnchor="middle" fontSize="10" fill="#3a6366">
                  (체류형 쉼터 필수 설비)
                </text>

                {/* Partition Wall */}
                <line x1="230" y1="35" x2="230" y2="345" stroke="#a85d3c" strokeWidth="3" strokeDasharray="8 5" />
                <text x="230" y="190" textAnchor="middle" fontSize="10" fontWeight="700" fill="#a85d3c" transform="rotate(-90 230 190)">
                  습기 차단 가벽 / 슬라이딩 도어
                </text>

                {/* Dry Zone */}
                <rect x="242" y="35" width="218" height="310" rx="8" fill="#faf3e6" stroke="#b8822a" strokeWidth="2" />
                <text x="351" y="65" textAnchor="middle" fontWeight="700" fontSize="14" fill="#7a5111">
                  ② 건식 존 (약 4.5평)
                </text>
                <text x="351" y="88" textAnchor="middle" fontSize="11" fill="#8f6727">
                  안료 배합 · 천연 점토 · 드로잉
                </text>
                <rect x="262" y="112" width="178" height="120" rx="8" fill="#fff" stroke="#d4a759" strokeWidth="1.5" />
                <text x="351" y="158" textAnchor="middle" fontSize="12" fontWeight="700" fill="#5e3e0c">
                  메인 원목 아틀리에 테이블
                </text>
                <text x="351" y="178" textAnchor="middle" fontSize="10.5" fill="#7a5c2a">
                  유리 연마판 · 막자사발 · 한지 드로잉
                </text>
                <text x="351" y="196" textAnchor="middle" fontSize="10" fill="#7a5c2a">
                  남향 채광창 확보 (자연광 색감 확인)
                </text>
                <rect x="262" y="252" width="178" height="72" rx="6" fill="#fff" stroke="#d4a759" />
                <text x="351" y="284" textAnchor="middle" fontSize="11" fontWeight="600" fill="#5e3e0c">
                  1인 휴식 데이베드 / 기록 책상
                </text>
                <text x="351" y="302" textAnchor="middle" fontSize="10" fill="#7a5c2a">
                  작업 일지 · 아로마 레시피 노트
                </text>

                {/* Drying & Archive Zone */}
                <rect x="472" y="35" width="133" height="310" rx="8" fill="#e9efe9" stroke="#263d30" strokeWidth="2" />
                <text x="538" y="65" textAnchor="middle" fontWeight="700" fontSize="13" fill="#263d30">
                  ③ 건조·아카이브
                </text>
                <text x="538" y="84" textAnchor="middle" fontSize="10.5" fill="#476353">
                  (약 2.5평)
                </text>
                <rect x="484" y="104" width="109" height="86" rx="6" fill="#fff" stroke="#6f8f7c" />
                <text x="538" y="138" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#263d30">
                  벽면·천장 건조 선반
                </text>
                <text x="538" y="156" textAnchor="middle" fontSize="9.5" fill="#526b5c">
                  수제 종이 · 점토 오브제
                </text>
                <text x="538" y="172" textAnchor="middle" fontSize="9.5" fill="#526b5c">
                  평면/행잉 건조
                </text>
                <rect x="484" y="204" width="109" height="62" rx="6" fill="#fff" stroke="#6f8f7c" />
                <text x="538" y="232" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#263d30">
                  차광 아카이브 장
                </text>
                <text x="538" y="249" textAnchor="middle" fontSize="9.5" fill="#526b5c">
                  오일·안료 밀폐 보관
                </text>
                <rect x="484" y="278" width="109" height="52" rx="6" fill="#d5e5d9" stroke="#263d30" />
                <text x="538" y="302" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#263d30">
                  제습기 상시존
                </text>
                <text x="538" y="318" textAnchor="middle" fontSize="9.5" fill="#263d30">
                  습도 45~50% 유지
                </text>
              </svg>
            ) : viewMode === 'greenhouse' ? (
              <svg
                viewBox="0 0 660 400"
                width="100%"
                style={{ display: 'block' }}
                aria-label="농업용 온실 내부 식물 및 시설 배치도"
              >
                {/* Greenhouse outer frame */}
                <rect x="18" y="18" width="624" height="364" rx="14" fill="#f6fbfa" stroke="#2b6e68" strokeWidth="3" />
                <text x="330" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="#2b6e68">
                  북측 (N) — 채광을 가리지 않는 전처리 · 건조 · 보관 시설 존 (바닥: 쇄석/야자매트 비포장)
                </text>

                {/* North Zone: Mobile Worktable, Hanging Drying, Storage Rack */}
                <rect x="34" y="48" width="185" height="92" rx="8" fill="#ffffff" stroke="#5b9a94" strokeWidth="1.5" />
                <text x="126" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1d4f4b">
                  ① 이동식 스텐 간이 작업대
                </text>
                <text x="126" y="94" textAnchor="middle" fontSize="10" fill="#466966">
                  바퀴형(비고정) · 1차 흙 털기
                </text>
                <text x="126" y="111" textAnchor="middle" fontSize="10" fill="#466966">
                  분갈이 · 삽목 · 수확물 정리
                </text>
                <text x="126" y="128" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#2b6e68">
                  ← 쉼터 출입구 최단 연결
                </text>

                <rect x="234" y="48" width="192" height="92" rx="8" fill="#fdf6e7" stroke="#c28d38" strokeWidth="1.5" />
                <text x="330" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fill="#7c510f">
                  ② 그늘 자연 건조 존
                </text>
                <text x="330" y="94" textAnchor="middle" fontSize="10" fill="#7d5c28">
                  천장 행잉 건조망 + 다단 건조대
                </text>
                <text x="330" y="111" textAnchor="middle" fontSize="10" fill="#7d5c28">
                  수확 허브·꽃잎·추출 찌꺼기 건조
                </text>
                <text x="330" y="128" textAnchor="middle" fontSize="9.5" fill="#9c6b17">
                  환기팬 통풍 라인 배치
                </text>

                <rect x="441" y="48" width="185" height="92" rx="8" fill="#f0ece3" stroke="#8a7a63" strokeWidth="1.5" />
                <text x="533" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4d4131">
                  ③ 도구·자재 보관 선반
                </text>
                <text x="533" y="94" textAnchor="middle" fontSize="10" fill="#635645">
                  농기구 · 화분 · 마사토/퇴비
                </text>
                <text x="533" y="111" textAnchor="middle" fontSize="10" fill="#635645">
                  황토/백토 포대 · 전정가위
                </text>
                <text x="533" y="128" textAnchor="middle" fontSize="9.5" fill="#73634e">
                  별도 창고 없이 깔끔히 통합
                </text>

                {/* Central Walkway */}
                <rect x="34" y="152" width="592" height="32" rx="6" fill="#e6e2d5" stroke="#c7bfb0" strokeDasharray="5 3" />
                <text x="330" y="172" textAnchor="middle" fontSize="11" fontWeight="600" fill="#544d40">
                  🚶 중앙 작업 통로 (폭 1.2m · 수레 이동 가능 · 야자매트/쇄석 마감)
                </text>

                {/* South-West: Mediterranean Dry Herb Bed */}
                <rect x="34" y="198" width="248" height="156" rx="10" fill="#e6f2e8" stroke="#2d6a4f" strokeWidth="2" />
                <text x="158" y="224" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1e4231">
                  ☀️ 남서측 건조 허브 베드 (극배수)
                </text>
                <text x="158" y="246" textAnchor="middle" fontSize="11" fill="#2f5944">
                  로즈마리 · 라벤더 · 타임 · 세이지
                </text>
                <text x="158" y="268" textAnchor="middle" fontSize="10" fill="#446956">
                  • 공통점: 강한 햇빛 + 건조·배수 최우선
                </text>
                <text x="158" y="286" textAnchor="middle" fontSize="10" fill="#446956">
                  • 높은 이랑/마사토 혼용으로 과습 방지
                </text>
                <text x="158" y="304" textAnchor="middle" fontSize="10" fill="#446956">
                  • 지중해성 허브끼리 동반 생육 우수
                </text>
                <text x="158" y="334" textAnchor="middle" fontSize="10" fontWeight="700" fill="#2d6a4f">
                  사계절 연속 수확 메인 구역
                </text>

                {/* South-Center: Hydroponics Rack + Geranium & Lemongrass */}
                <rect x="296" y="198" width="184" height="156" rx="10" fill="#e5f1fa" stroke="#2c6b9c" strokeWidth="2" />
                <text x="388" y="222" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1d4d73">
                  💧 남중측 수경재배 &amp; 습윤 존
                </text>
                <text x="388" y="242" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#2c6b9c">
                  DWC 수경 랙 · 코코피트 배지경
                </text>
                <text x="388" y="264" textAnchor="middle" fontSize="10" fill="#3a5e7a">
                  • 수경: 박하·바질·레몬밤·배초향
                </text>
                <text x="388" y="282" textAnchor="middle" fontSize="10" fill="#3a5e7a">
                  • 배지경: 레몬그라스·제라늄
                </text>
                <text x="388" y="300" textAnchor="middle" fontSize="10" fill="#3a5e7a">
                  • 천연 유기액비(바이오포닉스) 순환
                </text>
                <text x="388" y="334" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1d4d73">
                  사계절 깨끗한 잎 연중 수확
                </text>

                {/* South-East Corner: Eucalyptus Isolated Pot */}
                <rect x="494" y="198" width="132" height="156" rx="10" fill="#fbecef" stroke="#a85d3c" strokeWidth="2" />
                <text x="560" y="224" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#873419">
                  🚧 타감 격리 코너
                </text>
                <text x="560" y="246" textAnchor="middle" fontSize="11" fill="#9c4223">
                  유칼립투스
                </text>
                <text x="560" y="268" textAnchor="middle" fontSize="9.5" fill="#7a4533">
                  대형 독립 화분 2~3개
                </text>
                <text x="560" y="286" textAnchor="middle" fontSize="9.5" fill="#7a4533">
                  강한 타감작용 격리
                </text>
                <text x="560" y="304" textAnchor="middle" fontSize="9.5" fill="#7a4533">
                  낙엽은 천연 염료로!
                </text>
                <text x="560" y="334" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#a85d3c">
                  (감귤류 화분도 여기)
                </text>

                <text x="330" y="373" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#2b6e68">
                  ☀️ 남측 (S) — 최대 채광면 · 측창 자동 개폐기 &amp; 관수 라인
                </text>
              </svg>
            ) : (
              <svg
                viewBox="0 0 680 450"
                width="100%"
                style={{ display: 'block' }}
                aria-label="생추어리 토지 배치도"
              >
                {/* Land Boundary */}
                <rect x="14" y="14" width="652" height="422" rx="14" fill="#f4f1e8" stroke="#8a9685" strokeWidth="2" strokeDasharray="6 4" />

                {/* Winter NW Wind Arrow */}
                <g opacity="0.75">
                  <path d="M 32 32 L 78 60" stroke="#4a7c9b" strokeWidth="2.5" markerEnd="url(#arrowBlue)" />
                  <text x="30" y="26" fontSize="10" fontWeight="700" fill="#3a6682">
                    겨울 북서풍 ↘
                  </text>
                </g>

                <defs>
                  <marker id="arrowBlue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                    <path d="M0,0 L0,6 L7,3 z" fill="#4a7c9b" />
                  </marker>
                  <marker id="arrowFlow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                    <path d="M0,0 L0,6 L7,3 z" fill="#a85d3c" />
                  </marker>
                </defs>

                {/* Zone 1: NW Windbreak (Allelopathy isolated conifers) */}
                <g
                  className="zone-clickable"
                  onClick={() => setSelectedZoneId('windbreak')}
                >
                  <rect
                    x="30"
                    y="42"
                    width="620"
                    height="62"
                    rx="10"
                    fill={selectedZoneId === 'windbreak' ? '#c5dccb' : '#d8e6db'}
                    stroke="#263d30"
                    strokeWidth={selectedZoneId === 'windbreak' ? 3 : 1.5}
                  />
                  <text x="340" y="68" textAnchor="middle" fontWeight="700" fontSize="13" fill="#1e3629">
                    {isCompact
                      ? '🌿 북서측 컴팩트 경계 (좁은 측백 생울타리 · 교목 방풍림 생략)'
                      : '🌲 북서측 방풍림 & 강한 타감 수목 경계 (적송 · 측백 · 편백)'}
                  </text>
                  <text x="340" y="88" textAnchor="middle" fontSize="10.5" fill="#3f594a">
                    {isCompact
                      ? '소형 필지 그늘·타감 최소화 — 온실·쉼터를 북측에 붙여 남향 일조 확보'
                      : '겨울 찬바람 차단 + 솔잎 산성화/타감 구역 자연 격리 (허브밭과 3m+ 이격)'}
                  </text>
                </g>

                {/* Zone 2: Shelter (10py) */}
                <g
                  className="zone-clickable"
                  onClick={() => setSelectedZoneId('shelter')}
                >
                  <rect
                    x="36"
                    y="126"
                    width="220"
                    height="122"
                    rx="10"
                    fill={selectedZoneId === 'shelter' ? '#f5dfc4' : '#f9ead7'}
                    stroke="#a85d3c"
                    strokeWidth={selectedZoneId === 'shelter' ? 3 : 2}
                  />
                  <text x="146" y="156" textAnchor="middle" fontWeight="700" fontSize="13.5" fill="#7d3a1d">
                    🏡 농촌체류형 쉼터 (10평)
                  </text>
                  <text x="146" y="176" textAnchor="middle" fontSize="11" fill="#8f4c2f">
                    연면적 33㎡ 이하 · 핵심 아틀리에
                  </text>
                  <text x="146" y="198" textAnchor="middle" fontSize="10" fill="#6b4432">
                    습식(추출·펄프) | 건식(재료·드로잉)
                  </text>
                  <text x="146" y="216" textAnchor="middle" fontSize="10" fill="#6b4432">
                    건조·아카이브(제습기) · 전기 5kW+
                  </text>
                  <text x="146" y="236" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#a85d3c">
                    [클릭: 상세 설계 확인]
                  </text>
                </g>

                {/* Zone 3: Agricultural Greenhouse */}
                <g
                  className="zone-clickable"
                  onClick={() => setSelectedZoneId('greenhouse')}
                >
                  <rect
                    x="306"
                    y="122"
                    width="340"
                    height="130"
                    rx="10"
                    fill={selectedZoneId === 'greenhouse' ? '#d4ebe8' : '#e4f3f1'}
                    stroke="#2b6e68"
                    strokeWidth={selectedZoneId === 'greenhouse' ? 3 : 2}
                  />
                  <text x="476" y="152" textAnchor="middle" fontWeight="700" fontSize="13.5" fill="#1d4f4b">
                    🌿 농업용 온실 (약 {greenhousePyeong}평 · 비포장 바닥)
                  </text>
                  <text x="476" y="172" textAnchor="middle" fontSize="11" fill="#2c635e">
                    사계절 재배 + 1차 손질·자연 건조 + 도구 보관 통합
                  </text>
                  <text x="476" y="196" textAnchor="middle" fontSize="10" fill="#3b5e5b">
                    로즈마리 · 라벤더 · 타임 · 세이지 · 레몬그라스 · 제라늄
                  </text>
                  <text x="476" y="214" textAnchor="middle" fontSize="10" fill="#3b5e5b">
                    유칼립투스(독립 화분) · 행잉 건조대 · 농기구/점토 선반
                  </text>
                  <text x="476" y="236" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#2b6e68">
                    쉼터와 5~8m 최단 직선 동선 배치
                  </text>
                </g>

                {/* Zone 4: Allelopathy / Invasive Isolated Bed (Mugwort & Mint) */}
                <g
                  className="zone-clickable"
                  onClick={() => setSelectedZoneId('mugwort_zone')}
                >
                  <rect
                    x="36"
                    y="276"
                    width="195"
                    height="136"
                    rx="10"
                    fill={selectedZoneId === 'mugwort_zone' ? '#e7d8cb' : '#f0e5dc'}
                    stroke="#8c5a3c"
                    strokeWidth={selectedZoneId === 'mugwort_zone' ? 3 : 1.5}
                  />
                  <text x="133" y="306" textAnchor="middle" fontWeight="700" fontSize="12.5" fill="#6b3f24">
                    🚧 타감·번식 격리 베드
                  </text>
                  <text x="133" y="326" textAnchor="middle" fontSize="11" fill="#7c5238">
                    쑥(강한 타감) · 박하(뿌리 번식)
                  </text>
                  <text x="133" y="348" textAnchor="middle" fontSize="10" fill="#6e5342">
                    깊이 30cm+ 방근판 격리
                  </text>
                  <text x="133" y="366" textAnchor="middle" fontSize="10" fill="#6e5342">
                    중부 노지 월동 최강자
                  </text>
                  <text x="133" y="388" textAnchor="middle" fontSize="9.5" fill="#8c5a3c">
                    안료(올리브그린)·섬유질 공급
                  </text>
                </g>

                {/* Zone 5: South-facing Open Field Herb & Dye Flowers */}
                <g
                  className="zone-clickable"
                  onClick={() => setSelectedZoneId('flower_dye_zone')}
                >
                  <rect
                    x="252"
                    y="276"
                    width="255"
                    height="136"
                    rx="10"
                    fill={selectedZoneId === 'flower_dye_zone' ? '#f9e7b8' : '#fcf1d4'}
                    stroke="#b8822a"
                    strokeWidth={selectedZoneId === 'flower_dye_zone' ? 3 : 1.5}
                  />
                  <text x="379" y="306" textAnchor="middle" fontWeight="700" fontSize="13" fill="#7c510f">
                    🌼 남향 노지 허브 &amp; 천연 안료 꽃밭
                  </text>
                  <text x="379" y="328" textAnchor="middle" fontSize="11" fill="#8c621d">
                    배초향(방아) · 국화 · 메리골드 · 맨드라미
                  </text>
                  <text x="379" y="350" textAnchor="middle" fontSize="10" fill="#755a2c">
                    동반식물 혼식 · 일조 최상 남향 중앙
                  </text>
                  <text x="379" y="370" textAnchor="middle" fontSize="10" fill="#755a2c">
                    진홍(맨드라미) · 황금(메리골드) · 연황(국화)
                  </text>
                  <text x="379" y="392" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9c6b17">
                    ☀️ 남향 최대 채광 구역
                  </text>
                </g>

                {/* Zone 6: Compost & Rainwater Loop */}
                <g
                  className="zone-clickable"
                  onClick={() => setSelectedZoneId('compost_loop')}
                >
                  <rect
                    x="526"
                    y="276"
                    width="120"
                    height="136"
                    rx="10"
                    fill={selectedZoneId === 'compost_loop' ? '#d1e3d5' : '#e3efe6'}
                    stroke="#263d30"
                    strokeWidth={selectedZoneId === 'compost_loop' ? 3 : 1.5}
                  />
                  <text x="586" y="308" textAnchor="middle" fontWeight="700" fontSize="12" fill="#1f382a">
                    ♻️ 100% 생분해
                  </text>
                  <text x="586" y="326" textAnchor="middle" fontWeight="700" fontSize="12" fill="#1f382a">
                    퇴비 순환존
                  </text>
                  <text x="586" y="352" textAnchor="middle" fontSize="10" fill="#415c4c">
                    3칸 퇴비함
                  </text>
                  <text x="586" y="370" textAnchor="middle" fontSize="10" fill="#415c4c">
                    빗물 집수통
                  </text>
                  <text x="586" y="392" textAnchor="middle" fontSize="9.5" fill="#263d30">
                    자연 환원 루프
                  </text>
                </g>

                {/* Workflow Arrows Overlay */}
                {showFlow && (
                  <g>
                    {/* Field -> Greenhouse */}
                    <path
                      d="M 380 274 L 420 256"
                      stroke="#a85d3c"
                      strokeWidth="2.5"
                      strokeDasharray="5 3"
                      fill="none"
                      markerEnd="url(#arrowFlow)"
                    />
                    {/* Greenhouse -> Shelter (main workflow!) */}
                    <path
                      d="M 304 186 L 260 186"
                      stroke="#a85d3c"
                      strokeWidth="3.2"
                      fill="none"
                      markerEnd="url(#arrowFlow)"
                    />
                    <rect x="258" y="156" width="46" height="20" rx="4" fill="#a85d3c" />
                    <text x="281" y="170" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">
                      핵심동선
                    </text>
                    {/* Shelter -> Compost (via bottom path) */}
                    <path
                      d="M 146 250 C 146 266, 560 264, 578 274"
                      stroke="#263d30"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                      fill="none"
                      markerEnd="url(#arrowFlow)"
                    />
                  </g>
                )}
              </svg>
            )}
          </div>

          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 10, fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
            <span>
              <Wind size={13} style={{ verticalAlign: 'middle', marginRight: 3 }} />
              북서측 방풍림으로 온실 난방 손실 최소화
            </span>
            <span>
              <Eye size={13} style={{ verticalAlign: 'middle', marginRight: 3 }} />
              도면의 각 구역을 클릭하면 우측에 상세 설계가 표시됩니다
            </span>
          </div>

          {viewMode === 'greenhouse' && (
            <div className="grid-2" style={{ marginTop: 14, gap: 12 }}>
              <div className="alert alert-info" style={{ marginBottom: 0 }}>
                <div>
                  <strong>✅ 온실 내부 허용·안전 시설 (농업 목적 부합)</strong>
                  <ul style={{ margin: '6px 0 0', paddingLeft: 16, fontSize: '0.8rem' }}>
                    <li>이동식(바퀴형) 간이 작업대 — 분갈이·수확물 1차 손질</li>
                    <li>행잉 자연 건조망 · 조립식 재배 베드 · 화분 선반</li>
                    <li>농기구·퇴비·화분·천연 점토 원료 보관 선반</li>
                    <li>점적 관수, 환기팬, 차광막, 자동 개폐기, 빗물 연결</li>
                    <li>바닥: 흙 + 제초매트 / 쇄석(자갈) / 야자매트 (투수성 유지)</li>
                  </ul>
                </div>
              </div>
              <div className="alert alert-danger" style={{ marginBottom: 0 }}>
                <div>
                  <strong>❌ 온실 내부 금지·단속 위험 시설</strong>
                  <ul style={{ margin: '6px 0 0', paddingLeft: 16, fontSize: '0.8rem' }}>
                    <li>바닥 전면 콘크리트 타설 (농지 훼손·위성 단속 1순위)</li>
                    <li>고정식 주방·침실·화장실·보일러 설치 (주거화 간주)</li>
                    <li>화기(가스레인지) 상시 설치 · 카페/전시장 개조</li>
                    <li>👉 추출·배합·휴식은 반드시 <strong>10평 체류형 쉼터</strong>로 분리!</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Selected Zone Inspector */}
        <div className="card">
          <div className="card-title">
            <Compass size={18} />
            선택 구역 상세 설계
          </div>

          <div style={{ marginBottom: 12 }}>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--moss)', marginBottom: 4 }}>
              {selectedZone.name}
            </h3>
            <span className="badge badge-safe">{selectedZone.areaRatioNote}</span>
          </div>

          <p style={{ margin: '0 0 14px', fontSize: '0.88rem', color: 'var(--ink)' }}>
            {selectedZone.summary}
          </p>

          <div className="kpi-box" style={{ marginBottom: 14 }}>
            <div className="kpi-label">작업 순환 동선에서의 역할</div>
            <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--clay)' }}>
              {selectedZone.workflowStep}
            </div>
          </div>

          <div style={{ marginBottom: 14 }}>
            <strong style={{ fontSize: '0.86rem', color: 'var(--moss)' }}>
              배치 식물 / 주요 구성 요소
            </strong>
            <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: '0.85rem' }}>
              {selectedZone.plantsOrItems.map((item) => (
                <li key={item} style={{ marginBottom: 4 }}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <strong style={{ fontSize: '0.86rem', color: 'var(--clay)' }}>
              설계 &amp; 법적·생태 체크포인트
            </strong>
            <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
              {selectedZone.designRules.map((rule) => (
                <li key={rule} style={{ marginBottom: 5 }}>{rule}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
