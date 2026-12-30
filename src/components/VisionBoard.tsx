import React, { useEffect, useMemo, useState } from 'react';
import {
  ExternalLink,
  Image as ImageIcon,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  GAP_SEARCH_SUGGESTIONS,
  INITIAL_VISION_PINS,
  VISION_CATEGORY_LABELS,
  VisionCategory,
  VisionPin,
} from '../data/visionBoardData';

const CUSTOM_PINS_KEY = 'sanctuary-custom-vision-pins-v1';

export const VisionBoard: React.FC = () => {
  const [catFilter, setCatFilter] = useState<'all' | VisionCategory>('all');
  const [showAddForm, setShowAddForm] = useState(false);

  const [customPins, setCustomPins] = useState<VisionPin[]>(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_PINS_KEY);
      return saved ? (JSON.parse(saved) as VisionPin[]) : [];
    } catch {
      return [];
    }
  });

  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<VisionCategory>('greenhouse');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newPinUrl, setNewPinUrl] = useState('');
  const [newApplyPoint, setNewApplyPoint] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_PINS_KEY, JSON.stringify(customPins));
    } catch {
      // ignore
    }
  }, [customPins]);

  const allPins = useMemo(
    () => [...customPins, ...INITIAL_VISION_PINS],
    [customPins]
  );

  const filtered = useMemo(
    () =>
      catFilter === 'all'
        ? allPins
        : allPins.filter((p) => p.category === catFilter),
    [allPins, catFilter]
  );

  const handleAddCustomPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newImageUrl.trim()) return;
    const item: VisionPin = {
      id: `custom_${Date.now()}`,
      category: newCategory,
      titleKo: newTitle.trim(),
      imageUrl: newImageUrl.trim(),
      fallbackImageUrl: newImageUrl.trim(),
      pinUrl: newPinUrl.trim() || newImageUrl.trim(),
      applyPoint: newApplyPoint.trim() || '직접 추가한 생추어리 레퍼런스',
      isCustom: true,
    };
    setCustomPins((prev) => [item, ...prev]);
    setNewTitle('');
    setNewImageUrl('');
    setNewPinUrl('');
    setNewApplyPoint('');
    setShowAddForm(false);
  };

  const handleRemoveCustom = (id: string) => {
    setCustomPins((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div>
      <div className="section-intro">
        <h2>생추어리 비전 보드 (참 · CHAM 아카이브)</h2>
        <p>
          핀터레스트 <strong>참(CHAM)</strong> 보드에서 요가·인포그래픽을 걸러내고 추린 <strong>28개 실물 공간·온실·아포테카리·와비사비 무드</strong> 레퍼런스입니다. 로컬/Vault 저장 용량 <strong>0 MB</strong>(외부 이미지 URL 참조 방식)로 가볍게 관리됩니다.
        </p>
      </div>

      {/* Top Action Bar */}
      <div className="card" style={{ marginBottom: 18, padding: 14 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <div className="chip-row">
            <button
              type="button"
              className={`chip ${catFilter === 'all' ? 'active' : ''}`}
              onClick={() => setCatFilter('all')}
            >
              전체 ({allPins.length})
            </button>
            {(Object.keys(VISION_CATEGORY_LABELS) as VisionCategory[]).map((cat) => {
              const count = allPins.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  className={`chip ${catFilter === cat ? 'active' : ''}`}
                  onClick={() => setCatFilter(cat)}
                >
                  {VISION_CATEGORY_LABELS[cat].emoji}{' '}
                  {VISION_CATEGORY_LABELS[cat].label} ({count})
                </button>
              );
            })}
          </div>

          <div className="chip-row">
            <a
              href="https://kr.pinterest.com/geunhee/%EC%B0%B8cham/"
              target="_blank"
              rel="noreferrer"
              className="chip"
              style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 5 }}
            >
              📌 핀터레스트 원본 보드
              <ExternalLink size={12} />
            </a>
            <button
              type="button"
              className="chip active"
              onClick={() => setShowAddForm((v) => !v)}
            >
              <Plus size={13} style={{ verticalAlign: 'middle', marginRight: 3 }} />
              URL 레퍼런스 추가
            </button>
          </div>
        </div>

        {/* Add URL Form */}
        {showAddForm && (
          <form
            onSubmit={handleAddCustomPin}
            style={{
              marginTop: 14,
              paddingTop: 14,
              borderTop: '1px solid var(--border)',
            }}
          >
            <div className="grid-2" style={{ gap: 10 }}>
              <div className="field-group" style={{ marginBottom: 8 }}>
                <label className="field-label">레퍼런스 제목 *</label>
                <input
                  type="text"
                  className="input"
                  required
                  placeholder="예: 야키스기 탄화목 레이즈드 베드 사례"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                />
              </div>
              <div className="field-group" style={{ marginBottom: 8 }}>
                <label className="field-label">구역 카테고리</label>
                <select
                  className="select"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as VisionCategory)}
                >
                  {(Object.keys(VISION_CATEGORY_LABELS) as VisionCategory[]).map((cat) => (
                    <option key={cat} value={cat}>
                      {VISION_CATEGORY_LABELS[cat].emoji} {VISION_CATEGORY_LABELS[cat].label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field-group" style={{ marginBottom: 8 }}>
                <label className="field-label">이미지 주소 (우클릭 → 이미지 주소 복사) *</label>
                <input
                  type="url"
                  className="input"
                  required
                  placeholder="https://i.pinimg.com/736x/..."
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                />
              </div>
              <div className="field-group" style={{ marginBottom: 8 }}>
                <label className="field-label">원본 페이지 URL (선택)</label>
                <input
                  type="url"
                  className="input"
                  placeholder="https://kr.pinterest.com/pin/..."
                  value={newPinUrl}
                  onChange={(e) => setNewPinUrl(e.target.value)}
                />
              </div>
            </div>
            <div className="field-group" style={{ marginBottom: 10 }}>
              <label className="field-label">생추어리에 적용할 포인트 메모</label>
              <input
                type="text"
                className="input"
                placeholder="예: 온실 남서측 건조 허브 베드 마감으로 적용"
                value={newApplyPoint}
                onChange={(e) => setNewApplyPoint(e.target.value)}
              />
            </div>
            <button type="submit" className="chip active" style={{ padding: '8px 16px' }}>
              비전 보드에 추가 (로컬 용량 0MB)
            </button>
          </form>
        )}
      </div>

      {/* Vision Cards Grid */}
      <div className="vision-grid" style={{ marginBottom: 22 }}>
        {filtered.map((pin) => {
          const catInfo = VISION_CATEGORY_LABELS[pin.category];
          return (
            <article key={pin.id} className="vision-card">
              <div className="vision-img-wrap">
                <img
                  src={pin.imageUrl}
                  alt={pin.titleKo}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="vision-img"
                  onError={(e) => {
                    const el = e.currentTarget;
                    if (el.src !== pin.fallbackImageUrl) {
                      el.src = pin.fallbackImageUrl;
                    }
                  }}
                />
                <span className="vision-cat-pill">
                  {catInfo.emoji} {catInfo.label}
                </span>
              </div>

              <div className="vision-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 6 }}>
                  <h3 style={{ fontSize: '0.94rem', color: 'var(--moss)', lineHeight: 1.35 }}>
                    {pin.titleKo}
                  </h3>
                  {pin.isCustom && (
                    <button
                      type="button"
                      onClick={() => handleRemoveCustom(pin.id)}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        color: 'var(--clay)',
                        cursor: 'pointer',
                        padding: 2,
                      }}
                      title="삭제"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>

                <p className="vision-note">
                  <Sparkles size={12} style={{ verticalAlign: 'middle', marginRight: 4, color: 'var(--ochre)' }} />
                  {pin.applyPoint}
                </p>

                <a
                  href={pin.pinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="vision-link"
                >
                  <ImageIcon size={12} />
                  원본 핀에서 크게 보기
                  <ExternalLink size={11} />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      {/* Gap Analysis: What to collect next */}
      <div className="card">
        <div className="card-title">
          <Search size={18} />
          참(CHAM) 보드 분석: 앞으로 보강하면 좋은 실무 레퍼런스 4가지
        </div>
        <p style={{ margin: '0 0 12px', fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
          현재 보드는 <strong>재팬디·와비사비 목재 아틀리에, 유리온실 허브 건조, 아포테카리 병, 자연광 무드</strong>가 아주 일관되게 잘 잡혀 있습니다. 실제 시공·제작 단계를 위해 아래 4가지 실무 사례만 추가로 핀해 두시면 완벽해집니다.
        </p>
        <div className="grid-2" style={{ gap: 10 }}>
          {GAP_SEARCH_SUGGESTIONS.map((g) => (
            <a
              key={g.title}
              href={g.searchUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'block',
                padding: 12,
                borderRadius: 10,
                border: '1px solid var(--border)',
                background: 'var(--surface-soft)',
                textDecoration: 'none',
                color: 'inherit',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <strong style={{ color: 'var(--moss)', fontSize: '0.9rem' }}>
                  {g.title}
                </strong>
                <ExternalLink size={13} color="#5a635c" />
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>{g.reason}</div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
