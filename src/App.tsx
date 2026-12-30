import React, { useState } from 'react';
import {
  Calculator,
  CalendarDays,
  Compass,
  Droplets,
  Image as ImageIcon,
  Palette,
  ShieldAlert,
  Sprout,
  Trees,
  Wrench,
} from 'lucide-react';
import { ArtMaterialsLab } from './components/ArtMaterialsLab';
import { BudgetPlanner } from './components/BudgetPlanner';
import { CropCalendar } from './components/CropCalendar';
import { EquipmentGuide } from './components/EquipmentGuide';
import { HydroponicsLab } from './components/HydroponicsLab';
import { LandUsePlanner } from './components/LandUsePlanner';
import { LandscapePlanner } from './components/LandscapePlanner';
import { LegalChecker } from './components/LegalChecker';
import { VisionBoard } from './components/VisionBoard';

type TabId =
  | 'landuse'
  | 'landscape'
  | 'hydroponics'
  | 'calendar'
  | 'equipment'
  | 'art'
  | 'vision'
  | 'legal'
  | 'budget';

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
                  2채 집중형(10평 체류형 쉼터 + 농업용 온실) 토지·내부 도면 · 파종/수확 캘린더 · 시설/장비 · 제로케미컬 재료 · 인허가 · 자금 플래너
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
              <Compass size={16} />
              토지·쉼터·온실 도면
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'landscape' ? 'active' : ''}`}
              onClick={() => setActiveTab('landscape')}
            >
              <Sprout size={16} />
              조경·식재·베드 설계
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'hydroponics' ? 'active' : ''}`}
              onClick={() => setActiveTab('hydroponics')}
            >
              <Droplets size={16} />
              수경재배 랩
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'calendar' ? 'active' : ''}`}
              onClick={() => setActiveTab('calendar')}
            >
              <CalendarDays size={16} />
              파종·수확 캘린더
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'equipment' ? 'active' : ''}`}
              onClick={() => setActiveTab('equipment')}
            >
              <Wrench size={16} />
              시설·장비 체크리스트
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'art' ? 'active' : ''}`}
              onClick={() => setActiveTab('art')}
            >
              <Palette size={16} />
              생분해 재료 랩
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'vision' ? 'active' : ''}`}
              onClick={() => setActiveTab('vision')}
            >
              <ImageIcon size={16} />
              비전 보드 (참)
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'legal' ? 'active' : ''}`}
              onClick={() => setActiveTab('legal')}
            >
              <ShieldAlert size={16} />
              토지·인허가
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'budget' ? 'active' : ''}`}
              onClick={() => setActiveTab('budget')}
            >
              <Calculator size={16} />
              자금·일정
            </button>
          </nav>
        </div>
      </header>

      <main className="main-content">
        {activeTab === 'landuse' && <LandUsePlanner />}
        {activeTab === 'landscape' && <LandscapePlanner />}
        {activeTab === 'hydroponics' && <HydroponicsLab />}
        {activeTab === 'calendar' && <CropCalendar />}
        {activeTab === 'equipment' && <EquipmentGuide />}
        {activeTab === 'art' && <ArtMaterialsLab />}
        {activeTab === 'vision' && <VisionBoard />}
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
