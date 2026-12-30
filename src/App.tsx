import React, { useState } from 'react';
import {
  Calculator,
  Compass,
  Palette,
  ShieldAlert,
  Trees,
} from 'lucide-react';
import { ArtMaterialsLab } from './components/ArtMaterialsLab';
import { BudgetPlanner } from './components/BudgetPlanner';
import { LandUsePlanner } from './components/LandUsePlanner';
import { LegalChecker } from './components/LegalChecker';

type TabId = 'landuse' | 'art' | 'legal' | 'budget';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('landuse');

  return (
    <div className="app-shell">
      <header className="top-header">
        <div className="header-inner">
          <div className="brand-row">
            <div className="brand-title-group">
              <div className="brand-badge">
                <Trees size={24} />
              </div>
              <div>
                <div className="brand-title">
                  Sanctuary · 생추어리{' '}
                  <span>1인 아로마 추출 &amp; 100% 생분해 예술 작업실 마스터플랜</span>
                </div>
                <div className="brand-sub">
                  2채 집중형(10평 체류형 쉼터 + 농업용 온실) 토지 배치 · 작업 동선 · 제로케미컬 재료 · 법적 인허가 · 자금 계획 통합 플래너
                </div>
              </div>
            </div>
          </div>

          <nav className="nav-tabs" aria-label="생추어리 플래너 메뉴">
            <button
              type="button"
              className={`nav-tab ${activeTab === 'landuse' ? 'active' : ''}`}
              onClick={() => setActiveTab('landuse')}
            >
              <Compass size={17} />
              토지 배치 &amp; 동선
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'art' ? 'active' : ''}`}
              onClick={() => setActiveTab('art')}
            >
              <Palette size={17} />
              100% 생분해 재료 랩
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'legal' ? 'active' : ''}`}
              onClick={() => setActiveTab('legal')}
            >
              <ShieldAlert size={17} />
              토지·인허가 체커
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'budget' ? 'active' : ''}`}
              onClick={() => setActiveTab('budget')}
            >
              <Calculator size={17} />
              자금 &amp; 일정 플래너
            </button>
          </nav>
        </div>
      </header>

      <main className="main-content">
        {activeTab === 'landuse' && <LandUsePlanner />}
        {activeTab === 'art' && <ArtMaterialsLab />}
        {activeTab === 'legal' && <LegalChecker />}
        {activeTab === 'budget' && <BudgetPlanner />}
      </main>

      <footer className="app-footer">
        <strong>Sanctuary (생추어리)</strong> · 1인 전용 아로마 추출 및 100% 생분해성 예술 재료 아틀리에 구축 프로젝트 · 관련 아로마 시뮬레이터:{' '}
        <a
          href="https://bi0philia.github.io/aroma-lab/"
          target="_blank"
          rel="noreferrer"
          style={{ color: 'var(--moss)', fontWeight: 600 }}
        >
          Aroma Lab
        </a>
      </footer>
    </div>
  );
};

export default App;
