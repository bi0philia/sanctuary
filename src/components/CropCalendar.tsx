import React, { useMemo, useState } from 'react';
import { CalendarDays, Sprout } from 'lucide-react';
import { CROP_TIMELINES, CropPhase } from '../data/sanctuaryExtended';

const MONTHS = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];

const PHASE_STYLE: Record<CropPhase, { bg: string; label: string; text: string }> = {
  none: { bg: '#f2efe8', label: '', text: '#a39e93' },
  sow: { bg: '#dcefd9', label: '파종/정식', text: '#215932' },
  grow: { bg: '#eef5e6', label: '생육', text: '#4a6b35' },
  harvest: { bg: '#f4c87a', label: '수확·추출', text: '#6e4206' },
  winter: { bg: '#dfe9f0', label: '월동', text: '#2c536e' },
};

export const CropCalendar: React.FC = () => {
  const [zoneFilter, setZoneFilter] = useState<'all' | 'open_field' | 'greenhouse'>('all');
  const [selectedId, setSelectedId] = useState<string>(CROP_TIMELINES[0].id);

  const items = useMemo(
    () =>
      zoneFilter === 'all'
        ? CROP_TIMELINES
        : CROP_TIMELINES.filter((c) => c.zone === zoneFilter),
    [zoneFilter]
  );

  const selected =
    CROP_TIMELINES.find((c) => c.id === selectedId) ?? CROP_TIMELINES[0];

  return (
    <div>
      <div className="section-intro">
        <h2>식물 파종 – 정식 – 수확 – 월동 12개월 타임라인</h2>
        <p>
          한국 중부 지방 기후 기준으로 <strong>노지 식물</strong>과 <strong>온실 식물</strong>의 연간 사이클을 한눈에 보고, 사계절 끊김 없이 아로마 추출과 천연 예술 재료 수확이 이어지도록 계획하세요.
        </p>
      </div>

      {/* Controls & Legend */}
      <div className="card" style={{ marginBottom: 18, padding: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div className="chip-row">
            <button
              type="button"
              className={`chip ${zoneFilter === 'all' ? 'active' : ''}`}
              onClick={() => setZoneFilter('all')}
            >
              전체 ({CROP_TIMELINES.length}종)
            </button>
            <button
              type="button"
              className={`chip ${zoneFilter === 'open_field' ? 'active' : ''}`}
              onClick={() => setZoneFilter('open_field')}
            >
              🌾 중부 노지 식물
            </button>
            <button
              type="button"
              className={`chip ${zoneFilter === 'greenhouse' ? 'active' : ''}`}
              onClick={() => setZoneFilter('greenhouse')}
            >
              🌿 온실 식물 (사계절)
            </button>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', fontSize: '0.78rem' }}>
            {(['sow', 'grow', 'harvest', 'winter'] as CropPhase[]).map((p) => (
              <span key={p} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 4,
                    background: PHASE_STYLE[p].bg,
                    border: '1px solid rgba(0,0,0,0.12)',
                    display: 'inline-block',
                  }}
                />
                {PHASE_STYLE[p].label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Gantt Table */}
      <div className="card" style={{ overflowX: 'auto', marginBottom: 18 }}>
        <div className="card-title">
          <CalendarDays size={18} />
          연간 재배·수확 간트 차트 (행을 클릭하면 하단에 상세 재배·예술 활용 팁이 표시됩니다)
        </div>
        <table className="clean-table" style={{ minWidth: 760 }}>
          <thead>
            <tr>
              <th style={{ width: 190 }}>식물명</th>
              <th style={{ width: 72 }}>구역</th>
              {MONTHS.map((m) => (
                <th key={m} style={{ textAlign: 'center', padding: '8px 4px' }}>
                  {m}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((crop) => {
              const isSelected = crop.id === selected.id;
              return (
                <tr
                  key={crop.id}
                  onClick={() => setSelectedId(crop.id)}
                  style={{
                    cursor: 'pointer',
                    background: isSelected ? 'var(--sage)' : undefined,
                  }}
                >
                  <td>
                    <strong style={{ color: 'var(--moss)' }}>{crop.name}</strong>
                  </td>
                  <td>
                    <span className={`badge ${crop.zone === 'open_field' ? 'badge-warn' : 'badge-safe'}`}>
                      {crop.zone === 'open_field' ? '노지' : '온실'}
                    </span>
                  </td>
                  {crop.months.map((phase, idx) => {
                    const st = PHASE_STYLE[phase];
                    return (
                      <td key={idx} style={{ padding: '6px 3px' }}>
                        <div
                          title={`${crop.name} ${MONTHS[idx]}: ${st.label || '휴지기'}`}
                          style={{
                            height: 24,
                            borderRadius: 6,
                            background: st.bg,
                            color: st.text,
                            fontSize: '0.68rem',
                            fontWeight: 700,
                            display: 'grid',
                            placeItems: 'center',
                          }}
                        >
                          {phase === 'harvest'
                            ? '수확'
                            : phase === 'sow'
                            ? '파종'
                            : phase === 'winter'
                            ? '월동'
                            : ''}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Selected Crop Detail */}
      <div className="card">
        <div className="card-title">
          <Sprout size={18} />
          선택 식물 상세 가이드: {selected.name} ({selected.zone === 'open_field' ? '중부 노지' : '온실'})
        </div>
        <div className="grid-3" style={{ gap: 12 }}>
          <div className="kpi-box">
            <div className="kpi-label">번식 · 파종 / 정식 방법</div>
            <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{selected.propagation}</div>
          </div>
          <div className="kpi-box">
            <div className="kpi-label">수확 적기</div>
            <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--clay)' }}>
              {selected.harvestTarget}
            </div>
          </div>
          <div className="kpi-box">
            <div className="kpi-label">100% 생분해 예술 재료 활용</div>
            <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--moss)' }}>
              {selected.artUse}
            </div>
          </div>
        </div>
        <div className="alert alert-info" style={{ marginTop: 12, marginBottom: 0 }}>
          <div>
            <strong>생추어리 현장 팁:</strong> {selected.tip}
          </div>
        </div>
      </div>
    </div>
  );
};
