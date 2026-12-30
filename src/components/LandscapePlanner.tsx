import React, { useMemo, useState } from 'react';
import { CheckCircle2, Layers, ShieldAlert, Sprout, Sun } from 'lucide-react';
import {
  HABIT_LABELS,
  LANDSCAPE_PLANTS,
  PlantHabit,
  RAISED_BED_LABELS,
} from '../data/landscapeData';

export const LandscapePlanner: React.FC = () => {
  const [habitFilter, setHabitFilter] = useState<'all' | PlantHabit>('all');
  const [zoneFilter, setZoneFilter] = useState<'all' | '노지' | '온실'>('all');

  const filtered = useMemo(() => {
    return LANDSCAPE_PLANTS.filter((p) => {
      if (habitFilter !== 'all' && p.habit !== habitFilter) return false;
      if (zoneFilter !== 'all' && p.zone !== zoneFilter) return false;
      return true;
    });
  }, [habitFilter, zoneFilter]);

  return (
    <div>
      <div className="section-intro">
        <h2>조경 · 식재 설계 &amp; 레이즈드 베드(Raised Bed) 전략</h2>
        <p>
          생추어리에 <strong>레이즈드 베드</strong>가 어디에 잘 맞는지(제로케미컬 자재·농지법 기준 포함), 그리고 <strong>1년생·다년생 / 초본·관목·목본</strong>별 구체적인 수직 층위(키)와 평면 식재 배치를 설계합니다.
        </p>
      </div>

      {/* Section 1: Raised Bed Strategy */}
      <div className="card" style={{ marginBottom: 18 }}>
        <div className="card-title">
          <Sprout size={18} />
          Q. 레이즈드 베드(Raised Bed)가 생추어리에 잘 맞을까? → "하이브리드 전략"이 정석!
        </div>

        <div className="grid-3" style={{ gap: 12, marginBottom: 14 }}>
          <div className="alert alert-info" style={{ marginBottom: 0 }}>
            <div>
              <strong>✅ 강력 추천 구역 (높이 35~45cm)</strong>
              <ul style={{ margin: '6px 0 0', paddingLeft: 16, fontSize: '0.82rem' }}>
                <li><strong>온실 건조 허브(로즈마리·라벤더·타임·세이지)</strong>: 장마철 과습 방지·극배수 구현</li>
                <li><strong>노지 쑥·박하 격리 구역</strong>: 깊이 35cm 방근판 + 베드 결합으로 뿌리 탈출 차단</li>
                <li><strong>1인 작업 편의</strong>: 허리 부담 감소, 흙 튀김 최소화</li>
              </ul>
            </div>
          </div>

          <div className="alert alert-warn" style={{ marginBottom: 0 }}>
            <div>
              <strong>⚖️ 낮은 베드(20~30cm) 또는 노지 직식재</strong>
              <ul style={{ margin: '6px 0 0', paddingLeft: 16, fontSize: '0.82rem' }}>
                <li><strong>남향 노지 꽃밭(배초향·국화·캐모마일·메리골드·맨드라미)</strong></li>
                <li>중부 노지 겨울엔 높은 베드가 땅보다 더 빨리 얼어 다년생 뿌리 동해 위험 → <strong>25cm 이하 낮은 베드 + 낙엽 멀칭</strong> 권장</li>
                <li><strong>방풍림 목본(적송·측백·편백)</strong>은 무조건 지중 직식재!</li>
              </ul>
            </div>
          </div>

          <div className="alert alert-danger" style={{ marginBottom: 0 }}>
            <div>
              <strong>🚫 생추어리 자재 &amp; 농지법 절대 주의</strong>
              <ul style={{ margin: '6px 0 0', paddingLeft: 16, fontSize: '0.82rem' }}>
                <li><strong>화학 방부목(CCA/ACQ) 금지!</strong> 토양 용출 → 제로케미컬 원칙 위배</li>
                <li><strong>시멘트·콘크리트 고정 조적 금지!</strong> (농지법 훼손 단속 위험)</li>
                <li>👉 <strong>추천 자재</strong>: 국산 무방부 낙엽송/삼나무(불에 그을리는 탄화 마감), 건식 자연석 쌓기, 아연도금/코르텐강 프레임</li>
              </ul>
            </div>
          </div>
        </div>

        <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', background: 'var(--surface-soft)', padding: '10px 12px', borderRadius: 8 }}>
          <strong>📏 1인 작업실 최적 베드 규격 가이드:</strong> 베드 폭은 양쪽에서 팔이 닿는 <strong>1.0 ~ 1.2m</strong>, 길이는 <strong>2.5 ~ 3.5m</strong>, 베드 사이 통로 폭은 수레가 지나는 <strong>0.8 ~ 1.0m</strong>(야자매트·우드칩 마감)로 설계하면 관리가 가장 쾌적합니다.
        </div>
      </div>

      {/* Section 2: Vertical Layering & Detailed Planting Diagram */}
      <div className="card" style={{ marginBottom: 18 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 8,
            marginBottom: 12,
          }}
        >
          <div className="card-title" style={{ marginBottom: 0 }}>
            <Layers size={18} />
            남향 일조 기준 4단 수직 식재 단면도 (키·층위·계절 릴레이 설계)
          </div>
          <span className="badge badge-safe">
            <Sun size={12} /> 북(높음) → 남(낮음) 계단식 배치로 그늘 간섭 0%
          </span>
        </div>

        <div className="blueprint-box">
          <svg
            viewBox="0 0 720 300"
            width="100%"
            style={{ display: 'block' }}
            aria-label="생추어리 4단 수직 식재 조경 단면도"
          >
            {/* Sky & Ground */}
            <rect x="0" y="0" width="720" height="235" fill="#f7f5ee" />
            <rect x="0" y="235" width="720" height="65" fill="#dfd5c3" />
            <line x1="0" y1="235" x2="720" y2="235" stroke="#8a7a63" strokeWidth="2" />

            {/* Sun on South (Right) */}
            <circle cx="670" cy="42" r="22" fill="#f5c65c" opacity="0.85" />
            <text x="670" y="46" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7c4d0f">
              남향 ☀️
            </text>
            <path d="M 642 54 L 560 95" stroke="#e0a938" strokeWidth="1.5" strokeDasharray="4 3" />
            <path d="M 642 64 L 400 130" stroke="#e0a938" strokeWidth="1.5" strokeDasharray="4 3" />

            {/* Layer 4: NW Windbreak Trees (Left) */}
            <polygon points="75,38 30,180 120,180" fill="#2d543f" />
            <polygon points="135,58 95,185 175,185" fill="#3a6b4f" />
            <rect x="68" y="180" width="14" height="55" fill="#6b4b35" />
            <rect x="129" y="185" width="12" height="50" fill="#6b4b35" />
            <text x="102" y="258" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1f382a">
              4층 · 상록 교목 (3~15m)
            </text>
            <text x="102" y="275" textAnchor="middle" fontSize="10" fill="#4d5c52">
              적송 · 측백 · 편백 (노지 직식재)
            </text>
            <text x="102" y="290" textAnchor="middle" fontSize="9.5" fill="#823618">
              강한 타감 → 3m+ 이격
            </text>

            {/* Buffer Path */}
            <rect x="182" y="225" width="48" height="10" fill="#c7bfb0" />
            <text x="206" y="218" textAnchor="middle" fontSize="9" fill="#5a635c">
              이격 통로
            </text>

            {/* Layer 3: Tall Perennials & Annual Accent (80~120cm) */}
            {/* Raised bed low frame */}
            <rect x="240" y="212" width="145" height="23" rx="3" fill="#a87c52" stroke="#6b4b35" />
            <ellipse cx="275" cy="145" rx="22" ry="62" fill="#7c5cbf" opacity="0.82" />
            <ellipse cx="315" cy="155" rx="20" ry="52" fill="#c94c6a" opacity="0.85" />
            <ellipse cx="355" cy="162" rx="22" ry="46" fill="#e5c126" opacity="0.85" />
            <text x="312" y="258" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#263d30">
              3층 · 중후경 (80~120cm)
            </text>
            <text x="312" y="275" textAnchor="middle" fontSize="10" fill="#4d5c52">
              배초향(보라) · 맨드라미(진홍) · 국화(노랑)
            </text>
            <text x="312" y="290" textAnchor="middle" fontSize="9.5" fill="#5a635c">
              (쑥은 별도 방근 격리 베드)
            </text>

            {/* Layer 2: Mid Shrubs / Annual Band (40~70cm) */}
            <rect x="398" y="206" width="148" height="29" rx="3" fill="#b3885e" stroke="#6b4b35" />
            <circle cx="435" cy="178" r="24" fill="#e89b2d" opacity="0.9" />
            <circle cx="475" cy="176" r="26" fill="#8d72b8" opacity="0.85" />
            <circle cx="515" cy="180" r="23" fill="#5b8a67" opacity="0.85" />
            <text x="472" y="258" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#263d30">
              2층 · 중경 (40~70cm)
            </text>
            <text x="472" y="275" textAnchor="middle" fontSize="10" fill="#4d5c52">
              노지: 메리골드 · (박하 격리)
            </text>
            <text x="472" y="290" textAnchor="middle" fontSize="9.5" fill="#2b6e68">
              온실 베드: 라벤더 · 세이지 · 제라늄
            </text>

            {/* Layer 1: Foreground Groundcover (15~30cm) */}
            <rect x="558" y="218" width="136" height="17" rx="3" fill="#c29a72" stroke="#6b4b35" />
            <ellipse cx="595" cy="208" rx="26" ry="12" fill="#ffffff" stroke="#d9b44a" strokeWidth="2" />
            <ellipse cx="655" cy="208" rx="28" ry="12" fill="#7aa874" />
            <text x="626" y="258" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#263d30">
              1층 · 전경/지피 (15~30cm)
            </text>
            <text x="626" y="275" textAnchor="middle" fontSize="10" fill="#4d5c52">
              노지: 로만 캐모마일 (하얀 카펫)
            </text>
            <text x="626" y="290" textAnchor="middle" fontSize="9.5" fill="#2b6e68">
              온실 베드 엣지: 타임 (백리향)
            </text>
          </svg>
        </div>

        <div className="grid-2" style={{ marginTop: 14, gap: 12, fontSize: '0.84rem' }}>
          <div style={{ background: 'var(--surface-soft)', padding: 12, borderRadius: 10 }}>
            <strong>🌸 노지 꽃밭 3열 구체 배치 (폭 1.2m × 길이 4m 베드 기준)</strong>
            <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
              <li><strong>북측 뒷줄 (간격 50cm)</strong>: 배초향(다년생 보라) + 맨드라미(1년생 진홍) + 국화(다년생 가을 노랑) 교차 식재</li>
              <li><strong>중앙 중간줄 (간격 30cm)</strong>: 메리골드(1년생 황금 띠 — 6~10월 내내 개화 &amp; 천연 해충 방제)</li>
              <li><strong>남측 앞줄 (간격 25cm)</strong>: 로만 캐모마일(다년생 지피 — 하얀 꽃 카펫 &amp; 토양 보습)</li>
            </ul>
          </div>
          <div style={{ background: 'var(--surface-soft)', padding: 12, borderRadius: 10 }}>
            <strong>🌿 온실 건조 허브 베드 3열 구체 배치 (높이 40cm 레이즈드 베드)</strong>
            <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
              <li><strong>뒷줄 (간격 70cm)</strong>: 로즈마리(상록 관목 1m+ 골격) + 레몬그라스(별도 습도 중간 구역)</li>
              <li><strong>중간줄 (간격 50cm)</strong>: 트루 라벤더 + 세이지(은회색 잎 대비 &amp; 같은 건조 물주기)</li>
              <li><strong>앞줄 엣지 (간격 30cm)</strong>: 타임(백리향 — 베드 턱 위로 자연스럽게 늘어지는 연출)</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Section 3: Complete Botanical Habit & Lifespan Table */}
      <div className="card">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
            marginBottom: 14,
          }}
        >
          <div className="card-title" style={{ marginBottom: 0 }}>
            <CheckCircle2 size={18} />
            생추어리 15종 식물 조경 분류표 (1년생·다년생 / 초본·관목·목본 / 레이즈드 베드 적합성)
          </div>

          <div className="chip-row">
            <button
              type="button"
              className={`chip ${habitFilter === 'all' ? 'active' : ''}`}
              onClick={() => setHabitFilter('all')}
            >
              전체 성상
            </button>
            {(Object.keys(HABIT_LABELS) as PlantHabit[]).map((h) => (
              <button
                key={h}
                type="button"
                className={`chip ${habitFilter === h ? 'active' : ''}`}
                onClick={() => setHabitFilter(h)}
              >
                {HABIT_LABELS[h].label}
              </button>
            ))}
            <button
              type="button"
              className={`chip ${zoneFilter === '노지' ? 'active' : ''}`}
              onClick={() => setZoneFilter(zoneFilter === '노지' ? 'all' : '노지')}
            >
              🌾 노지만
            </button>
            <button
              type="button"
              className={`chip ${zoneFilter === '온실' ? 'active' : ''}`}
              onClick={() => setZoneFilter(zoneFilter === '온실' ? 'all' : '온실')}
            >
              🌿 온실만
            </button>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="clean-table" style={{ minWidth: 820 }}>
            <thead>
              <tr>
                <th>식물명</th>
                <th>성상 (초본·관목·목본)</th>
                <th>생활사</th>
                <th>층위 · 키 · 간격</th>
                <th>레이즈드 베드</th>
                <th>조경 역할 &amp; 계절 색감</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td>
                    <strong style={{ color: 'var(--moss)' }}>{p.name}</strong>
                    <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
                      배치: {p.zone}
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${HABIT_LABELS[p.habit].badgeClass}`}>
                      {HABIT_LABELS[p.habit].label}
                    </span>
                  </td>
                  <td style={{ whiteSpace: 'nowrap', fontWeight: 600, fontSize: '0.82rem' }}>
                    {p.lifespan}
                  </td>
                  <td style={{ fontSize: '0.8rem' }}>
                    <strong>{p.layer}</strong>
                    <br />
                    키 {p.heightCm} · 간격 {p.spacingCm}
                  </td>
                  <td style={{ maxWidth: 210 }}>
                    <span className={`badge ${RAISED_BED_LABELS[p.raisedBedFit].badgeClass}`}>
                      {RAISED_BED_LABELS[p.raisedBedFit].label}
                    </span>
                    <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', marginTop: 3 }}>
                      {p.raisedBedReason}
                    </div>
                  </td>
                  <td style={{ fontSize: '0.81rem' }}>
                    {p.visualRole}
                    <div style={{ fontSize: '0.76rem', color: 'var(--clay)', marginTop: 2 }}>
                      🎨 {p.bloomColorSeason}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="alert alert-info" style={{ marginTop: 14, marginBottom: 0 }}>
          <ShieldAlert size={16} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong>조경 설계 핵심 요약:</strong> <strong>목본(상록 교목) + 관목(온실 상록 허브)</strong>이 사계절 변하지 않는 정원의 뼈대(약 50%)를 잡아주고,{' '}
            <strong>다년생 숙근 초본</strong>(배초향·국화·캐모마일·쑥·박하)이 매년 봄 자연스럽게 되살아나며,{' '}
            <strong>1년생 초본</strong>(메리골드·맨드라미)이 여름~가을 천연 물감용 원색 포인트를 폭발시키는 구조가 가장 손이 덜 가면서도 아름다운 생추어리 식재입니다.
          </div>
        </div>
      </div>
    </div>
  );
};
