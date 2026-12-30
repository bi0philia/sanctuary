import React, { useState } from 'react';
import { Leaf, Palette, Recycle, Sparkles } from 'lucide-react';
import { BIODEGRADABLE_RECIPES } from '../data/sanctuaryData';

export const ArtMaterialsLab: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(BIODEGRADABLE_RECIPES[0].id);
  const [batchGrams, setBatchGrams] = useState<number>(200);

  const recipe =
    BIODEGRADABLE_RECIPES.find((r) => r.id === selectedId) ??
    BIODEGRADABLE_RECIPES[0];

  const extractPct = (ratioStr: string): number | null => {
    const match = ratioStr.match(/(\d+)/);
    return match ? Number(match[1]) : null;
  };

  return (
    <div>
      <div className="section-intro">
        <h2>100% 생분해성 예술 재료 연구실 (Zero-Chemical Atelier)</h2>
        <p>
          아크릴 미디엄·레진·합성 젯소·합성 방부제를 <strong>완전히 배제</strong>하고, 아로마 추출 후 남는 식물 부산물과 천연 바인더만으로 자연으로 돌아가는 예술 재료를 설계합니다.
        </p>
      </div>

      <div className="alert alert-info" style={{ marginBottom: 18 }}>
        <Recycle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>생추어리 절대 원칙:</strong> 식물 재배 → 아로마 추출(오일·하이드로졸) →{' '}
          <strong>추출 잔여물(달임액·찌꺼기·섬유질)로 물감·점토·종이 제작</strong> → 사용 후 자연 퇴비 환원까지 100% 생분해 순환 고리를 유지합니다.
        </div>
      </div>

      <div className="chip-row" style={{ marginBottom: 18 }}>
        {BIODEGRADABLE_RECIPES.map((r) => (
          <button
            key={r.id}
            type="button"
            className={`chip ${selectedId === r.id ? 'active' : ''}`}
            onClick={() => setSelectedId(r.id)}
          >
            {r.category}
          </button>
        ))}
      </div>

      <div className="grid-2">
        {/* Recipe & Batch Calculator */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            <div className="card-title" style={{ marginBottom: 0 }}>
              <Palette size={18} />
              {recipe.title}
            </div>
            <span className="badge badge-safe">{recipe.zeroChemicalBadge}</span>
          </div>

          <p style={{ margin: '0 0 14px', fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
            핵심 기반 부산물: <strong>{recipe.baseMaterial}</strong>
          </p>

          <div className="field-group">
            <div className="field-label">
              <span>시뮬레이션 제작 배치 총량</span>
              <strong style={{ color: 'var(--moss)' }}>{batchGrams} g (mL)</strong>
            </div>
            <input
              type="range"
              min={50}
              max={1000}
              step={50}
              value={batchGrams}
              onChange={(e) => setBatchGrams(Number(e.target.value))}
              className="range-slider"
            />
          </div>

          <table className="clean-table">
            <thead>
              <tr>
                <th>천연 재료</th>
                <th>비율</th>
                <th>계산량</th>
                <th>역할</th>
              </tr>
            </thead>
            <tbody>
              {recipe.ingredients.map((ing) => {
                const pct = extractPct(ing.ratio);
                const amount = pct !== null ? `${Math.round((batchGrams * pct) / 100)}g` : '극소량';
                return (
                  <tr key={ing.name}>
                    <td><strong>{ing.name}</strong></td>
                    <td>{ing.ratio}</td>
                    <td style={{ color: 'var(--clay)', fontWeight: 700 }}>{amount}</td>
                    <td style={{ color: 'var(--ink-muted)' }}>{ing.role}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="alert alert-warn" style={{ marginTop: 14, marginBottom: 0 }}>
            <Sparkles size={16} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>보관 &amp; 마감 팁:</strong> {recipe.storageTip}
            </div>
          </div>
        </div>

        {/* Process & Plant Color Palette */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <div className="card-title">
              <Leaf size={18} />
              제작 공정 (쉼터 습식·건식 연계)
            </div>
            <ol style={{ margin: 0, paddingLeft: 20, fontSize: '0.88rem' }}>
              {recipe.steps.map((s) => (
                <li key={s} style={{ marginBottom: 8 }}>{s}</li>
              ))}
            </ol>
          </div>

          <div className="card">
            <div className="card-title">
              <Palette size={18} />
              생추어리 식물 팔레트 색감·질감 매핑
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {recipe.colorSources.map((cs) => (
                <div
                  key={cs}
                  style={{
                    padding: '9px 12px',
                    borderRadius: 8,
                    background: 'var(--surface-soft)',
                    fontSize: '0.86rem',
                    fontWeight: 500,
                  }}
                >
                  {cs}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
