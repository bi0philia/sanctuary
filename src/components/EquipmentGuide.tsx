import React, { useEffect, useMemo, useState } from 'react';
import { CheckSquare, ShoppingBag, Wrench } from 'lucide-react';
import {
  EQUIPMENT_CATEGORY_LABELS,
  EQUIPMENT_ITEMS,
  EquipmentCategory,
} from '../data/sanctuaryExtended';

const STORAGE_KEY = 'sanctuary-equipment-checked-v1';

export const EquipmentGuide: React.FC = () => {
  const [catFilter, setCatFilter] = useState<'all' | EquipmentCategory>('all');
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore
    }
  }, [checkedIds]);

  const toggle = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const filtered = useMemo(
    () =>
      catFilter === 'all'
        ? EQUIPMENT_ITEMS
        : EQUIPMENT_ITEMS.filter((i) => i.category === catFilter),
    [catFilter]
  );

  const totalMid = EQUIPMENT_ITEMS.reduce((s, i) => s + i.budgetMidManwon, 0);
  const acquiredMid = EQUIPMENT_ITEMS.filter((i) => checkedIds.includes(i.id)).reduce(
    (s, i) => s + i.budgetMidManwon,
    0
  );

  return (
    <div>
      <div className="section-intro">
        <h2>시설물 &amp; 장비 마스터 체크리스트 (용도 · 예산 · 구매처 · 사용법)</h2>
        <p>
          2채 집중형 시설부터 소형 증류기, 100% 생분해 예술 도구, 온실·방근 자재까지 실제 구매처와 현장 사용법을 한 번에 정리했습니다. 준비 완료한 항목을 체크해 진도를 관리하세요.
        </p>
      </div>

      <div className="grid-3" style={{ marginBottom: 18 }}>
        <div className="kpi-box highlight">
          <div className="kpi-label">전체 시설·장비 추정 합계 (중간가 기준)</div>
          <div className="kpi-value">약 {totalMid.toLocaleString()}만 원</div>
          <div className="kpi-sub">토지비·기반공사(전기/관정) 별도</div>
        </div>
        <div className="kpi-box">
          <div className="kpi-label">준비 완료 항목</div>
          <div className="kpi-value" style={{ color: 'var(--moss)' }}>
            {checkedIds.length} / {EQUIPMENT_ITEMS.length}개
          </div>
          <div className="kpi-sub">확보 예산 약 {acquiredMid.toLocaleString()}만 원</div>
        </div>
        <div className="kpi-box">
          <div className="kpi-label">절감 핵심 팁</div>
          <div className="kpi-value" style={{ fontSize: '1rem', color: 'var(--clay)' }}>
            지자체 보조금 활용
          </div>
          <div className="kpi-sub">빗물저금통·소형 농업용 온실·퇴비함은 시·군 농업기술센터 지원사업 확인!</div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 18, padding: 14 }}>
        <div className="chip-row">
          <button
            type="button"
            className={`chip ${catFilter === 'all' ? 'active' : ''}`}
            onClick={() => setCatFilter('all')}
          >
            전체 ({EQUIPMENT_ITEMS.length})
          </button>
          {(Object.keys(EQUIPMENT_CATEGORY_LABELS) as EquipmentCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip ${catFilter === cat ? 'active' : ''}`}
              onClick={() => setCatFilter(cat)}
            >
              {EQUIPMENT_CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map((item) => {
          const done = checkedIds.includes(item.id);
          return (
            <div
              key={item.id}
              className="card"
              style={{
                padding: 16,
                background: done ? 'var(--sage)' : 'var(--surface)',
                borderColor: done ? '#bad4c3' : 'var(--border)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 12,
                  flexWrap: 'wrap',
                  marginBottom: 10,
                }}
              >
                <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={done}
                    onChange={() => toggle(item.id)}
                    style={{ width: 18, height: 18, accentColor: 'var(--moss)' }}
                  />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <strong style={{ fontSize: '1.02rem', color: 'var(--moss)' }}>
                        {item.name}
                      </strong>
                      <span className={`badge ${item.priority === '필수' ? 'badge-danger' : 'badge-warn'}`}>
                        {item.priority}
                      </span>
                      <span className="badge badge-safe">
                        {EQUIPMENT_CATEGORY_LABELS[item.category]}
                      </span>
                    </div>
                  </div>
                </label>
                <strong style={{ color: 'var(--clay)', fontSize: '0.94rem' }}>
                  {item.budgetRange}
                </strong>
              </div>

              <div className="grid-3" style={{ gap: 10, fontSize: '0.84rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.75)', padding: 10, borderRadius: 8, border: '1px solid var(--border)' }}>
                  <div style={{ fontWeight: 700, color: 'var(--moss)', marginBottom: 4 }}>
                    <CheckSquare size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    용도
                  </div>
                  {item.purpose}
                </div>

                <div style={{ background: 'rgba(255,255,255,0.75)', padding: 10, borderRadius: 8, border: '1px solid var(--border)' }}>
                  <div style={{ fontWeight: 700, color: 'var(--ochre)', marginBottom: 4 }}>
                    <ShoppingBag size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    추천 구매처
                  </div>
                  {item.whereToBuy}
                </div>

                <div style={{ background: 'rgba(255,255,255,0.75)', padding: 10, borderRadius: 8, border: '1px solid var(--border)' }}>
                  <div style={{ fontWeight: 700, color: 'var(--clay)', marginBottom: 4 }}>
                    <Wrench size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    사용법 &amp; 주의점
                  </div>
                  {item.howToUse}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
