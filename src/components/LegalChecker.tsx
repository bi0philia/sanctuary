import React, { useEffect, useState } from 'react';
import { AlertTriangle, FileCheck2, ShieldAlert } from 'lucide-react';
import { LAND_ZONE_COMPARISONS, LEGAL_CHECKLIST } from '../data/sanctuaryData';

const STORAGE_KEY = 'sanctuary-legal-checklist-v1';

export const LegalChecker: React.FC = () => {
  const [checked, setChecked] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // ignore
    }
  }, [checked]);

  const toggle = (id: string) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div>
      <div className="section-intro">
        <h2>토지 탐색 &amp; 법적 리스크·인허가 체커</h2>
        <p>
          <strong>주택 수 미포함 유지 + 2채 집중형(10평 체류형 쉼터 + 농업용 온실)</strong>을 위성 단속·이행강제금 스트레스 없이 합법적으로 구축하기 위한 용도지역 비교 및 계약 전 필수 점검표입니다.
        </p>
      </div>

      <div className="alert alert-danger" style={{ marginBottom: 18 }}>
        <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>그린벨트(개발제한구역) 매물 핵심 경고:</strong> 일반 농지와 달리 그린벨트에서는{' '}
          <strong>농촌체류형 쉼터(10평) 설치가 제한되거나 허가가 극도로 까다롭고</strong>, 온실도 바닥 콘크리트 포장 시 위성 단속 대상이 됩니다. 매물 계약 전 반드시 해당 지자체 개발제한구역 담당 부서에 지번 확인을 받으시고,{' '}
          <strong>계획관리지역·생산관리지역 일반 농지</strong> 매물을 병행 검토하는 것이 안전합니다.
        </div>
      </div>

      <div className="grid-2-wide">
        {/* Zone Comparison Table */}
        <div className="card">
          <div className="card-title">
            <ShieldAlert size={18} />
            용도지역별 2채 집중형(쉼터+온실) 적합성 비교
          </div>
          <table className="clean-table">
            <thead>
              <tr>
                <th>용도지역</th>
                <th>리스크</th>
                <th>체류형 쉼터(10평)</th>
                <th>농업용 온실</th>
              </tr>
            </thead>
            <tbody>
              {LAND_ZONE_COMPARISONS.map((z) => (
                <tr key={z.zoneName}>
                  <td>
                    <strong>{z.zoneName}</strong>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: 4 }}>
                      {z.keyNotes}
                    </div>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        z.riskLevel === 'low'
                          ? 'badge-safe'
                          : z.riskLevel === 'medium'
                          ? 'badge-warn'
                          : 'badge-danger'
                      }`}
                    >
                      {z.riskLevel === 'low'
                        ? '추천 (낮음)'
                        : z.riskLevel === 'medium'
                        ? '확인 필요'
                        : '고위험'}
                    </span>
                  </td>
                  <td>{z.shelterAllowed}</td>
                  <td>{z.greenhouseAllowed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Interactive Pre-Contract Checklist */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div className="card-title" style={{ marginBottom: 0 }}>
              <FileCheck2 size={18} />
              토지 계약 전 필수 확인 체크리스트
            </div>
            <span className="badge badge-safe">
              {checked.length} / {LEGAL_CHECKLIST.length} 확인
            </span>
          </div>

          {LEGAL_CHECKLIST.map((item) => {
            const done = checked.includes(item.id);
            return (
              <label key={item.id} className={`check-item ${done ? 'done' : ''}`}>
                <input
                  type="checkbox"
                  checked={done}
                  onChange={() => toggle(item.id)}
                />
                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--clay)' }}>
                    {item.category}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{item.title}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                    {item.detail}
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
};
