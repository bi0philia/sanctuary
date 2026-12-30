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
                  viewBox="0 0 760 410"
                  width="100%"
                  style={{ display: 'block', marginBottom: 14 }}
                  aria-label="농촌체류형 쉼터 3.6m x 9.1m 실측 평면도"
                >
                  {/* Dimension Top */}
                  <text x="380" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="#263d30">
                    ◀━━━━━━━━━━━━━━ 동서 9.1m (총 32.76㎡ · 9.91평 ≤ 33㎡) ━━━━━━━━━━━━━━▶
                  </text>
                  <text x="150" y="34" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1e4e52">
                    습식·리추얼 존 3.2m (상부 무난방 다락)
                  </text>
                  <text x="515" y="34" textAnchor="middle" fontSize="10" fontWeight="600" fill="#7a5111">
                    건식 아틀리에 존 5.9m (노출 서까래 경사 천장 2.6~3.6m)
                  </text>

                  {/* Outer Building Wall (9.1m -> 690px, 3.6m -> 260px) */}
                  <rect x="35" y="44" width="690" height="260" rx="4" fill="#fffdf8" stroke="#222924" strokeWidth="4" />

                  {/* North Wall Label (Insulation & Full-wall Storage) */}
                  <text x="380" y="57" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#5a635c">
                    북측 벽 (N) — 창문 최소화(단열 극대화) + 바닥~천장 아카이브·건조 수납벽
                  </text>

                  {/* === WEST: WET & RITUAL ZONE (x: 35..278, width: 243px = 3.2m) === */}
                  <rect x="39" y="62" width="236" height="238" fill="#ebf4f4" />

                  {/* 1-Person Sauna Booth (NW Corner: 1.1m x 1.1m) */}
                  <rect x="44" y="66" width="84" height="84" rx="4" fill="#f3dfc1" stroke="#8c5a3c" strokeWidth="2" />
                  <text x="86" y="96" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#6b3f24">
                    🔥 1인 사우나
                  </text>
                  <text x="86" y="112" textAnchor="middle" fontSize="9" fill="#7c5238">
                    1.1 × 1.1m
                  </text>
                  <text x="86" y="126" textAnchor="middle" fontSize="8.5" fill="#7c5238">
                    편백·3kW 로일리
                  </text>

                  {/* Toilet (N-Center of Wet Zone) */}
                  <rect x="132" y="66" width="68" height="72" rx="4" fill="#ffffff" stroke="#6aa5a9" strokeWidth="1.5" />
                  <text x="166" y="99" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1e4e52">
                    🚽 화장실
                  </text>
                  <text x="166" y="115" textAnchor="middle" fontSize="8.5" fill="#527477">
                    정화조 5인+
                  </text>

                  {/* Extraction Sink & Distiller Bench (East wall of Wet Zone) */}
                  <rect x="206" y="66" width="64" height="148" rx="4" fill="#ffffff" stroke="#2e6f73" strokeWidth="2" />
                  <text x="238" y="118" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1e4e52">
                    ⚗️ 추출
                  </text>
                  <text x="238" y="133" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1e4e52">
                    싱크대
                  </text>
                  <text x="238" y="152" textAnchor="middle" fontSize="8.5" fill="#466966">
                    1.5 × 0.65m
                  </text>
                  <text x="238" y="167" textAnchor="middle" fontSize="8" fill="#466966">
                    증류기·펄프
                  </text>
                  <text x="238" y="180" textAnchor="middle" fontSize="8" fill="#466966">
                    환기후드
                  </text>

                  {/* Deep Soaking Tub (SW Corner: 1.15m x 0.80m) */}
                  <rect x="44" y="216" width="112" height="78" rx="8" fill="#cfe7e8" stroke="#2e6f73" strokeWidth="2.5" />
                  <rect x="52" y="224" width="96" height="62" rx="6" fill="#e5f4f5" stroke="#6aa5a9" />
                  <text x="100" y="250" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#164549">
                    🛁 깊은 반신욕조
                  </text>
                  <text x="100" y="266" textAnchor="middle" fontSize="9" fill="#2e6f73">
                    1.15 × 0.8m (편백/스톤)
                  </text>
                  <text x="100" y="280" textAnchor="middle" fontSize="8" fill="#2e6f73">
                    온수기 150L
                  </text>

                  {/* Picture Window #2 (SW Corner Garden View!) */}
                  <line x1="35" y1="220" x2="35" y2="296" stroke="#2580b3" strokeWidth="7" />
                  <line x1="42" y1="304" x2="156" y2="304" stroke="#2580b3" strokeWidth="7" />
                  <text x="98" y="320" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1d658f">
                    🪟 통창 #2 (욕조 코너 정원뷰 · 1.4m)
                  </text>

                  {/* Moisture Barrier Partition Wall */}
                  <line x1="278" y1="44" x2="278" y2="304" stroke="#a85d3c" strokeWidth="4" />
                  <rect x="272" y="224" width="12" height="44" fill="#fffdf8" stroke="#a85d3c" strokeWidth="1.5" />
                  <text x="278" y="148" textAnchor="middle" fontSize="9" fontWeight="700" fill="#a85d3c" transform="rotate(-90 278 148)">
                    방수 가벽 + 기밀 도어
                  </text>

                  {/* === EAST: DRY ATELIER ZONE (x: 280..721, width: 441px = 5.9m) === */}
                  <rect x="281" y="62" width="440" height="238" fill="#fcf8ef" />

                  {/* North Full-Wall Archive & Drying Shelves + Dehumidifier */}
                  <rect x="290" y="66" width="290" height="44" rx="4" fill="#e6efe8" stroke="#263d30" strokeWidth="1.5" />
                  <text x="435" y="86" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#263d30">
                    📚 북측 풀월 아카이브 · 건조 선반 (4.2m × 0.45m)
                  </text>
                  <text x="435" y="102" textAnchor="middle" fontSize="8.5" fill="#466151">
                    차광 오일장 · 천연 안료 · 수제종이 건조 · 제습기(45~50%)
                  </text>

                  {/* Loft Ladder */}
                  <rect x="290" y="114" width="60" height="24" rx="3" fill="#ead8be" stroke="#8c5a3c" />
                  <text x="320" y="130" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#6b3f24">
                    🪜 다락 계단
                  </text>

                  {/* Main Wood Atelier Workbench */}
                  <rect x="372" y="138" width="186" height="82" rx="6" fill="#ffffff" stroke="#b8822a" strokeWidth="2" />
                  <text x="465" y="170" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#6e470c">
                    🎨 메인 원목 아틀리에 테이블
                  </text>
                  <text x="465" y="188" textAnchor="middle" fontSize="9.5" fill="#825b1d">
                    2.2m × 0.95m (유리 뮬러 · 점토 · 드로잉)
                  </text>
                  <text x="465" y="204" textAnchor="middle" fontSize="8.5" fill="#825b1d">
                    남향 통창 자연광 직수용
                  </text>

                  {/* East Plaster Wall & Easel */}
                  <rect x="658" y="86" width="56" height="148" rx="4" fill="#f3ede1" stroke="#a69780" strokeDasharray="4 3" />
                  <text x="686" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#5c4f3d" transform="rotate(-90 686 156)">
                    석회/규조토 미장 여백 벽 + 이젤
                  </text>

                  {/* Window Bench (Window Seat) along South Picture Window #1 */}
                  <rect x="324" y="250" width="234" height="48" rx="4" fill="#f2dfc1" stroke="#9e6b21" strokeWidth="2" />
                  <text x="441" y="271" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#6e470c">
                    🛋️ 붙박이 창가 벤치 (윈도우 시트)
                  </text>
                  <text x="441" y="287" textAnchor="middle" fontSize="8.5" fill="#7c541a">
                    길이 3.0m × 깊이 55cm × 높이 43cm (하단 수납함)
                  </text>

                  {/* Picture Window #1 (South Main: 3.0m!) */}
                  <line x1="324" y1="304" x2="558" y2="304" stroke="#2580b3" strokeWidth="8" />
                  {/* T&T Vent Window */}
                  <line x1="564" y1="304" x2="614" y2="304" stroke="#53a4d1" strokeWidth="6" strokeDasharray="6 2" />
                  {/* Patio Entry Door */}
                  <line x1="624" y1="304" x2="696" y2="304" stroke="#a85d3c" strokeWidth="6" />
                  <text x="441" y="321" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1d658f">
                    🪟 통창 #1 (3.0m 3중 로이 픽스창)
                  </text>
                  <text x="589" y="321" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#2c7ca8">
                    환기창
                  </text>
                  <text x="660" y="321" textAnchor="middle" fontSize="9" fontWeight="700" fill="#a85d3c">
                    🚪 출입문
                  </text>

                  {/* South Engawa Deck (1.3m x 9.1m = 11.83m2 <= 12m2) */}
                  <rect x="35" y="330" width="690" height="58" rx="6" fill="#e8dcc8" stroke="#8c6d46" strokeWidth="1.5" />
                  <text x="380" y="356" textAnchor="middle" fontSize="11" fontWeight="700" fill="#5e4526">
                    🪵 남향 툇마루(엔가와) 데크 — 폭 1.3m × 길이 9.1m = 11.83㎡ (합법 12㎡ 이하 · 처마 80cm)
                  </text>
                  <text x="380" y="374" textAnchor="middle" fontSize="9.5" fill="#705636">
                    무방부 탄화목/하드우드 마감 · 남향 꽃밭 &amp; 온실로 바로 연결 · 여름 직사광선 차단
                  </text>

                  {/* Depth Dimension Right */}
                  <text x="742" y="175" textAnchor="middle" fontSize="10" fontWeight="700" fill="#263d30" transform="rotate(90 742 175)">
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
                    📐 동서 단면 입면도 — 전체 높이 3.95m (법정 4.0m 이하 준수) &amp; 다락 vs 노출 서까래 구조
                  </text>

                  {/* Ground line */}
                  <line x1="25" y1="172" x2="735" y2="172" stroke="#6e6556" strokeWidth="2" />

                  {/* Sloped Roof Shed / Gable profile (Left 3.95m -> Right 3.0m) */}
                  <polygon points="45,42 715,72 715,172 45,172" fill="#fffdf8" stroke="#222924" strokeWidth="2.5" />
                  {/* Deep Eaves */}
                  <line x1="28" y1="41" x2="732" y2="73" stroke="#5e4526" strokeWidth="5" />

                  {/* Wet Zone 1F (2.25m) */}
                  <rect x="47" y="96" width="232" height="75" fill="#ebf4f4" stroke="#2e6f73" strokeWidth="1.5" />
                  <text x="163" y="130" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1e4e52">
                    1층 습식 존 (천장고 2.25m)
                  </text>
                  <text x="163" y="148" textAnchor="middle" fontSize="9" fill="#466966">
                    사우나 · 반신욕조 · 추출 싱크
                  </text>

                  {/* Unheated Loft above Wet Zone (avg height ~1.25m <= 1.8m) */}
                  <polygon points="47,45 279,55 279,95 47,95" fill="#f2e6d3" stroke="#8c5a3c" strokeWidth="1.5" />
                  <text x="163" y="75" textAnchor="middle" fontSize="10" fontWeight="700" fill="#6b3f24">
                    🛏️ 무난방 다락 로프트 (순수 1.1~1.3m)
                  </text>
                  <text x="163" y="89" textAnchor="middle" fontSize="8.5" fill="#7c5238">
                    연면적 미포함 · 휴식/건조·작품 보관
                  </text>

                  {/* Dry Atelier Open Rafter Ceiling (2.6m ~ 3.55m!) */}
                  <polygon points="281,56 713,74 713,171 281,171" fill="#fcf8ef" stroke="#b8822a" strokeWidth="1.5" />
                  {/* Exposed Dark Wood Rafters */}
                  <line x1="340" y1="59" x2="340" y2="75" stroke="#6b4b35" strokeWidth="3" />
                  <line x1="420" y1="62" x2="420" y2="78" stroke="#6b4b35" strokeWidth="3" />
                  <line x1="500" y1="65" x2="500" y2="81" stroke="#6b4b35" strokeWidth="3" />
                  <line x1="580" y1="69" x2="580" y2="85" stroke="#6b4b35" strokeWidth="3" />
                  <line x1="660" y1="72" x2="660" y2="88" stroke="#6b4b35" strokeWidth="3" />

                  <text x="497" y="114" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#6e470c">
                    ✨ 건식 아틀리에 오픈 경사 천장 (천장고 2.6m ~ 3.55m)
                  </text>
                  <text x="497" y="134" textAnchor="middle" fontSize="9.5" fill="#825b1d">
                    다크 우드 노출 서까래 + 3.0m 남향 통창 + 창가 벤치 (10평의 2배 개방감!)
                  </text>

                  {/* Height Markers */}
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
                  <strong>🪟 통창 &amp; 건축 시방 (제작사 전달용 핵심 스펙)</strong>
                  <ul style={{ margin: '6px 0 0', paddingLeft: 16, fontSize: '0.8rem' }}>
                    <li><strong>규격</strong>: 3.6m × 9.1m = 32.76㎡ (≤33㎡) · 최고높이 3.95m (≤4.0m)</li>
                    <li><strong>통창 #1 (남향 메인)</strong>: 폭 3.0m × 높이 2.1m 3중 로이 픽스창 + 옆 0.7m T&amp;T 환기창 + 하부 창가 벤치(깊이 55cm)</li>
                    <li><strong>통창 #2 (욕조 코너)</strong>: 폭 1.4m × 높이 1.5m 코너 픽스창(바닥 +60cm 위) → 대나무/이끼 정원뷰</li>
                    <li><strong>데크·처마</strong>: 남향 1.3m × 9.1m = 11.83㎡ (≤12㎡) + 처마 80cm</li>
                  </ul>
                </div>
              </div>
              <div className="alert alert-warn" style={{ marginBottom: 0 }}>
                <div>
                  <strong>⚡ 욕조·사우나·추출 필수 설비 스펙</strong>
                  <ul style={{ margin: '6px 0 0', paddingLeft: 16, fontSize: '0.8rem' }}>
                    <li><strong>계약전력</strong>: 최소 7~10kW(단상) — 사우나(3kW)+온수기+증류기 동시 대비</li>
                    <li><strong>온수·오수</strong>: 저장식 전기온수기 150L 이상 + 정화조 5인용 이상</li>
                    <li><strong>다락</strong>: 습식 존 상부 무난방 로프트(순수 1.1~1.3m, 연면적 미포함)</li>
                    <li><strong>제로케미컬 마감</strong>: 석회/규조토 미장 + 목재 아마인유·밀랍 오일</li>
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
