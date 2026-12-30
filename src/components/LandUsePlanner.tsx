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
              <div>
                {/* 1. Architectural Floorplan (3.6m x 9.1m = 32.76m2) */}
                <svg
                  viewBox="0 0 760 440"
                  width="100%"
                  style={{ display: 'block', marginBottom: 14 }}
                  aria-label="농촌체류형 쉼터 3.6m x 9.1m 실측 평면도"
                >
                  <defs>
                    <marker id="arrowWind" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
                      <path d="M0,0 L0,6 L6,3 z" fill="#2b8a9c" />
                    </marker>
                  </defs>

                  {/* Dimension Top */}
                  <text x="380" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill="#263d30">
                    ◀━━━━━━━━━━━━━━ 동서 9.1m (총 32.76㎡ · 9.91평 ≤ 33㎡) ━━━━━━━━━━━━━━▶
                  </text>
                  <text x="155" y="32" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#1e4e52">
                    독립 화장실 + 목욕실(사우나·욕조) + 추출 (상부 매트리스 다락)
                  </text>
                  <text x="515" y="32" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#7a5111">
                    건식 아틀리에 5.7m (노출 서까래 2.6~3.55m · 맞통풍 고창)
                  </text>

                  {/* Outer Building Wall (9.1m -> 690px, 3.6m -> 260px) */}
                  <rect x="35" y="44" width="690" height="260" rx="4" fill="#fffdf8" stroke="#222924" strokeWidth="4" />

                  {/* North High Clerestory Windows for Cross-Ventilation! */}
                  <line x1="360" y1="44" x2="450" y2="44" stroke="#2b8a9c" strokeWidth="7" strokeDasharray="8 2" />
                  <line x1="540" y1="44" x2="630" y2="44" stroke="#2b8a9c" strokeWidth="7" strokeDasharray="8 2" />
                  <text x="495" y="57" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1d6d7d">
                    🪟 북측 상부 고창 ×2 (바닥 +2.1m · 틸트 개폐 → 맞통풍 배출!)
                  </text>

                  {/* === WEST: SEPARATED BATH RITUAL + SEPARATE TOILET + EXTRACTION (x: 39..290, ~3.4m) === */}
                  {/* Bath & Sauna Room (West-most, completely separated from toilet!) */}
                  <rect x="39" y="62" width="150" height="238" fill="#e5f2f3" />
                  <line x1="189" y1="44" x2="189" y2="304" stroke="#2e6f73" strokeWidth="3" />
                  <rect x="184" y="160" width="10" height="36" fill="#fffdf8" stroke="#2e6f73" strokeWidth="1.5" />

                  {/* 1-Person Sauna Booth (NW Corner: 1.1m x 1.05m) */}
                  <rect x="44" y="66" width="88" height="82" rx="4" fill="#f3dfc1" stroke="#8c5a3c" strokeWidth="2" />
                  <text x="88" y="94" textAnchor="middle" fontSize="10" fontWeight="700" fill="#6b3f24">
                    🔥 1인 사우나
                  </text>
                  <text x="88" y="110" textAnchor="middle" fontSize="8.8" fill="#7c5238">
                    1.1 × 1.05m
                  </text>
                  <text x="88" y="124" textAnchor="middle" fontSize="8" fill="#7c5238">
                    편백 · 3kW 로일리
                  </text>

                  {/* Shower / Changing Space inside Bath Room */}
                  <text x="160" y="106" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#2e6f73">
                    샤워·탈의
                  </text>

                  {/* Deep Soaking Tub (SW Corner: 1.15m x 0.80m) */}
                  <rect x="44" y="216" width="114" height="78" rx="8" fill="#c7e4e6" stroke="#2e6f73" strokeWidth="2.5" />
                  <rect x="52" y="224" width="98" height="62" rx="6" fill="#e3f3f4" stroke="#6aa5a9" />
                  <text x="101" y="249" textAnchor="middle" fontSize="10" fontWeight="700" fill="#164549">
                    🛁 깊은 반신욕조
                  </text>
                  <text x="101" y="264" textAnchor="middle" fontSize="8.5" fill="#2e6f73">
                    1.15 × 0.8m (편백/스톤)
                  </text>
                  <text x="101" y="278" textAnchor="middle" fontSize="8" fill="#2e6f73">
                    온수기 150L
                  </text>

                  {/* Picture Window #2 (SW Corner) + Bamboo Privacy Fence & Secret Moss Garden */}
                  <line x1="35" y1="220" x2="35" y2="296" stroke="#2580b3" strokeWidth="7" />
                  <line x1="42" y1="304" x2="156" y2="304" stroke="#2580b3" strokeWidth="7" />
                  <rect x="12" y="314" width="166" height="44" rx="6" fill="#dcebe0" stroke="#2d6a4f" strokeWidth="1.5" strokeDasharray="4 2" />
                  <text x="95" y="332" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1e4231">
                    🎋 대나무 가림 담장 + 비밀 이끼정원
                  </text>
                  <text x="95" y="347" textAnchor="middle" fontSize="8" fill="#3a5e4a">
                    통창 #2 야간 외부 시선 100% 차단 (츠보니와)
                  </text>

                  {/* Separate Japanese-style Toilet Room (0.9m x 1.3m, independent wall & door!) */}
                  <rect x="192" y="62" width="96" height="96" fill="#f2f4f0" stroke="#4f6356" strokeWidth="2" />
                  <text x="240" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fill="#263d30">
                    🚽 독립 화장실
                  </text>
                  <text x="240" y="108" textAnchor="middle" fontSize="8.5" fill="#4f6356">
                    0.9 × 1.3m (완전 분리)
                  </text>
                  <text x="240" y="123" textAnchor="middle" fontSize="8" fontWeight="600" fill="#2b6e68">
                    변기 상부 손세면대 일체형
                  </text>
                  <text x="240" y="138" textAnchor="middle" fontSize="8" fill="#5a635c">
                    정화조 5인+ · 전용 배기팬
                  </text>

                  {/* Extraction Sink & Distiller Bench (South of Toilet, x: 192..288) */}
                  <rect x="194" y="166" width="92" height="132" rx="4" fill="#ffffff" stroke="#2e6f73" strokeWidth="2" />
                  <text x="240" y="206" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e4e52">
                    ⚗️ 습식 추출
                  </text>
                  <text x="240" y="222" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e4e52">
                    싱크·증류대
                  </text>
                  <text x="240" y="240" textAnchor="middle" fontSize="8.5" fill="#466966">
                    1.4 × 0.65m
                  </text>
                  <text x="240" y="255" textAnchor="middle" fontSize="8" fill="#466966">
                    인덕션 · 환기후드
                  </text>
                  <text x="240" y="269" textAnchor="middle" fontSize="8" fill="#466966">
                    수제종이 펄프 세척
                  </text>

                  {/* Moisture Barrier Partition Wall */}
                  <line x1="291" y1="44" x2="291" y2="304" stroke="#a85d3c" strokeWidth="4" />
                  <rect x="285" y="162" width="12" height="36" fill="#fffdf8" stroke="#a85d3c" strokeWidth="1.5" />

                  {/* === EAST: DRY ATELIER ZONE (x: 294..721, ~5.7m) === */}
                  <rect x="294" y="62" width="427" height="238" fill="#fcf8ef" />

                  {/* Mini Pantry (Microwave + Electric Kettle) at NW corner of Dry Zone */}
                  <rect x="298" y="66" width="84" height="48" rx="4" fill="#faeee8" stroke="#a85d3c" strokeWidth="1.5" />
                  <text x="340" y="86" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#823618">
                    ☕ 미니 팬트리
                  </text>
                  <text x="340" y="102" textAnchor="middle" fontSize="8" fill="#823618">
                    전자레인지 · 포트
                  </text>

                  {/* North Full-Wall Archive & Drying Shelves + Dehumidifier */}
                  <rect x="388" y="66" width="268" height="48" rx="4" fill="#e6efe8" stroke="#263d30" strokeWidth="1.5" />
                  <text x="522" y="86" textAnchor="middle" fontSize="10" fontWeight="700" fill="#263d30">
                    📚 북측 풀월 아카이브 · 건조 선반 (높이 1.8m까지)
                  </text>
                  <text x="522" y="102" textAnchor="middle" fontSize="8.3" fill="#466151">
                    차광 오일장 · 안료 · 수제종이 건조 · 제습기 (상부 고창 확보!)
                  </text>

                  {/* Loft Ladder */}
                  <rect x="298" y="120" width="58" height="22" rx="3" fill="#ead8be" stroke="#8c5a3c" />
                  <text x="327" y="135" textAnchor="middle" fontSize="8" fontWeight="700" fill="#6b3f24">
                    🪜 다락 사다리
                  </text>

                  {/* Main Wood Atelier Workbench (Also Dining Table!) */}
                  <rect x="378" y="142" width="188" height="80" rx="6" fill="#ffffff" stroke="#b8822a" strokeWidth="2" />
                  <text x="472" y="172" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6e470c">
                    🎨 원목 아틀리에 테이블 (식사 겸용)
                  </text>
                  <text x="472" y="190" textAnchor="middle" fontSize="9.2" fill="#825b1d">
                    2.2m × 0.95m (안료·점토·드로잉·간편식)
                  </text>
                  <text x="472" y="206" textAnchor="middle" fontSize="8.2" fill="#825b1d">
                    남향 통창 자연광 + 대각선 맞통풍
                  </text>

                  {/* Cross-Ventilation Airflow Arrows (South T&T -> North High Clerestory!) */}
                  <path
                    d="M 590 296 C 570 230, 440 160, 410 56"
                    stroke="#2b8a9c"
                    strokeWidth="2.2"
                    strokeDasharray="6 4"
                    fill="none"
                    markerEnd="url(#arrowWind)"
                  />
                  <path
                    d="M 595 296 C 600 220, 595 140, 585 56"
                    stroke="#2b8a9c"
                    strokeWidth="2.2"
                    strokeDasharray="6 4"
                    fill="none"
                    markerEnd="url(#arrowWind)"
                  />
                  <rect x="572" y="160" width="76" height="20" rx="10" fill="#e1f2f5" stroke="#2b8a9c" />
                  <text x="610" y="174" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1d6d7d">
                    💨 맞통풍 라인
                  </text>

                  {/* East Plaster Wall & Easel */}
                  <rect x="664" y="84" width="52" height="148" rx="4" fill="#f3ede1" stroke="#a69780" strokeDasharray="4 3" />
                  <text x="690" y="156" textAnchor="middle" fontSize="9" fontWeight="700" fill="#5c4f3d" transform="rotate(-90 690 156)">
                    석회/규조토 미장 벽 + 이젤
                  </text>

                  {/* Window Bench (Window Seat) along South Picture Window #1 */}
                  <rect x="330" y="250" width="226" height="48" rx="4" fill="#f2dfc1" stroke="#9e6b21" strokeWidth="2" />
                  <text x="443" y="271" textAnchor="middle" fontSize="10" fontWeight="700" fill="#6e470c">
                    🛋️ 붙박이 창가 벤치 (윈도우 시트)
                  </text>
                  <text x="443" y="287" textAnchor="middle" fontSize="8.3" fill="#7c541a">
                    길이 3.0m × 깊이 55cm × 높이 43cm (하단 수납)
                  </text>

                  {/* Picture Window #1 (South Main: 3.0m) + T&T Vent + Entry Door */}
                  <line x1="330" y1="304" x2="556" y2="304" stroke="#2580b3" strokeWidth="8" />
                  <line x1="564" y1="304" x2="616" y2="304" stroke="#2b8a9c" strokeWidth="6" strokeDasharray="6 2" />
                  <line x1="626" y1="304" x2="696" y2="304" stroke="#a85d3c" strokeWidth="6" />
                  <text x="443" y="321" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1d658f">
                    🪟 통창 #1 (3.0m 3중 로이 픽스창)
                  </text>
                  <text x="590" y="321" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1d6d7d">
                    남측 환기창
                  </text>
                  <text x="661" y="321" textAnchor="middle" fontSize="9" fontWeight="700" fill="#a85d3c">
                    🚪 출입문
                  </text>

                  {/* South Engawa Deck + Outdoor Garden Hand-Wash Sink on East end! */}
                  <rect x="192" y="330" width="406" height="58" rx="6" fill="#e8dcc8" stroke="#8c6d46" strokeWidth="1.5" />
                  <text x="395" y="355" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#5e4526">
                    🪵 남향 툇마루(엔가와) 데크 (≤12㎡ 합법 · 처마 80cm)
                  </text>
                  <text x="395" y="373" textAnchor="middle" fontSize="9" fill="#705636">
                    무방부 탄화목/하드우드 · 남향 꽃밭 &amp; 온실 최단 연결
                  </text>

                  {/* Outdoor Hand-wash Garden Sink (Next to Entry Door toward Greenhouse!) */}
                  <rect x="606" y="330" width="126" height="58" rx="6" fill="#e1f0f5" stroke="#2580b3" strokeWidth="2" />
                  <text x="669" y="354" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#165070">
                    🚰 야외 손세척 수전
                  </text>
                  <text x="669" y="370" textAnchor="middle" fontSize="8.2" fill="#2c6b8c">
                    부동수전 + 돌/스텐볼
                  </text>
                  <text x="669" y="382" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#165070">
                    온실 흙손 세척 후 진입 →
                  </text>

                  {/* Depth Dimension Right */}
                  <text x="744" y="175" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#263d30" transform="rotate(90 744 175)">
                    남북 깊이 3.6m
                  </text>
                </svg>

                {/* 2. Architectural Cross-Section (Max Height 3.95m <= 4.0m) */}
                <svg
                  viewBox="0 0 760 195"
                  width="100%"
                  style={{ display: 'block' }}
                  aria-label="쉼터 동서 단면 입면도 (최고 높이 3.95m)"
                >
                  <rect x="0" y="0" width="760" height="195" rx="8" fill="#f7f4ec" stroke="#d8d1c2" />
                  <text x="380" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#263d30">
                    📐 동서 단면 입면도 — 전체 높이 3.95m (≤4.0m) &amp; 매트리스 전용 다락 vs 3.55m 오픈 서까래
                  </text>

                  {/* Ground line */}
                  <line x1="25" y1="172" x2="735" y2="172" stroke="#6e6556" strokeWidth="2" />

                  {/* Sloped Roof */}
                  <polygon points="45,42 715,72 715,172 45,172" fill="#fffdf8" stroke="#222924" strokeWidth="2.5" />
                  <line x1="28" y1="41" x2="732" y2="73" stroke="#5e4526" strokeWidth="5" />

                  {/* Wet + Toilet Zone 1F (2.25m) */}
                  <rect x="47" y="96" width="244" height="75" fill="#ebf4f4" stroke="#2e6f73" strokeWidth="1.5" />
                  <text x="169" y="128" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#1e4e52">
                    1층 목욕실 · 독립 화장실 · 추출 (2.25m)
                  </text>
                  <text x="169" y="146" textAnchor="middle" fontSize="8.8" fill="#466966">
                    사우나 · 반신욕조 | 분리 변기(상부 세면) | 싱크
                  </text>

                  {/* Sleeping Loft above Wet Zone */}
                  <polygon points="47,45 291,56 291,95 47,95" fill="#f2e6d3" stroke="#8c5a3c" strokeWidth="1.5" />
                  <text x="169" y="74" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#6b3f24">
                    🛏️ 1인 취침 로프트 (매트리스 1개 전용 · 순수 1.1~1.3m)
                  </text>
                  <text x="169" y="88" textAnchor="middle" fontSize="8.2" fill="#7c5238">
                    무난방 연면적 제외 · 건조/아카이브는 1층 북측 선반에서 처리!
                  </text>

                  {/* Dry Atelier Open Rafter Ceiling */}
                  <polygon points="293,57 713,74 713,171 293,171" fill="#fcf8ef" stroke="#b8822a" strokeWidth="1.5" />
                  <line x1="350" y1="60" x2="350" y2="76" stroke="#6b4b35" strokeWidth="3" />
                  <line x1="430" y1="63" x2="430" y2="79" stroke="#6b4b35" strokeWidth="3" />
                  <line x1="510" y1="66" x2="510" y2="82" stroke="#6b4b35" strokeWidth="3" />
                  <line x1="590" y1="69" x2="590" y2="85" stroke="#6b4b35" strokeWidth="3" />
                  <line x1="665" y1="72" x2="665" y2="88" stroke="#6b4b35" strokeWidth="3" />

                  <text x="503" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6e470c">
                    ✨ 건식 아틀리에 오픈 경사 천장 (2.6m ~ 3.55m) + 북측 상부 고창 맞통풍
                  </text>
                  <text x="503" y="134" textAnchor="middle" fontSize="9.2" fill="#825b1d">
                    다크 우드 노출 서까래 · 3.0m 통창 · 창가 벤치 · 미니 팬트리(전자레인지)
                  </text>

                  <text x="20" y="110" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#a85d3c" transform="rotate(-90 20 110)">
                    최고 3.95m ≤ 4m
                  </text>
                </svg>
              </div>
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

          {viewMode === 'shelter' && (
            <div className="grid-2" style={{ marginTop: 14, gap: 12 }}>
              <div className="alert alert-info" style={{ marginBottom: 0 }}>
                <div>
                  <strong>🪟 통창 · 맞통풍 · 프라이버시 시방 (제작사 전달용)</strong>
                  <ul style={{ margin: '6px 0 0', paddingLeft: 16, fontSize: '0.8rem' }}>
                    <li><strong>규격</strong>: 3.6m × 9.1m = 32.76㎡ (≤33㎡) · 최고높이 3.95m (≤4.0m)</li>
                    <li><strong>통창 #1 &amp; 맞통풍</strong>: 남향 3.0m 픽스창 + 0.7m 환기창 ↔ <strong>북측 상부 틸트 고창 ×2(바닥 +2.1m)</strong>로 대각선 맞통풍!</li>
                    <li><strong>통창 #2 프라이버시</strong>: 욕조 코너창 밖 1.5m에 <strong>대나무 가림 담장 + 비밀 이끼정원(츠보니와)</strong> 조성 (하프미러 필름은 야간에 밖에서 비치므로 금지!)</li>
                    <li><strong>야외 손세척</strong>: 툇마루 동측 끝(온실 방향) 동파방지 부동수전 + 돌/스텐 세면볼</li>
                  </ul>
                </div>
              </div>
              <div className="alert alert-warn" style={{ marginBottom: 0 }}>
                <div>
                  <strong>⚡ 독립 화장실 · 욕조 · 사우나 · 팬트리 스펙</strong>
                  <ul style={{ margin: '6px 0 0', paddingLeft: 16, fontSize: '0.8rem' }}>
                    <li><strong>일본식 독립 화장실</strong>: 0.9m × 1.3m 완전 분리 + <strong>물탱크 상부 손세면대 일체형 좌변기</strong></li>
                    <li><strong>미니 팬트리</strong>: 북측 선반 좌측 끝(0.8m) 전자레인지·전기포트 전용 콘센트 (식사는 원목 테이블 겸용)</li>
                    <li><strong>다락 로프트</strong>: <strong>1인 매트리스 1개 전용 취침 둥지</strong>(무난방 연면적 제외) · 건조/아카이브는 1층 선반</li>
                    <li><strong>전기·온수·정화조</strong>: 계약전력 7~10kW · 온수기 150L+ · 정화조 5인용+</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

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
