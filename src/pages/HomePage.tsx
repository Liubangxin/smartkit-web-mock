import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TabGroup } from '../components/TabGroup';
import { FunctionCardGrid } from '../components/FunctionCard';
import { SolutionFilter } from '../components/SolutionFilter';
import { AnnounceBlock } from '../components/AnnounceBlock';
import { NotificationBanner } from '../components/NotificationBanner';
import { tabContentMap, tabLabels } from '../data/tabContent';
import type { TabKey } from '../types';
import './HomePage.css';

const tabKeys: TabKey[] = ['storage', 'storage-server', 'virtualization', 'solution', 'server'];

export function HomePage() {
  const [activeTab, setActiveTab] = useState<TabKey>('storage');
  const navigate = useNavigate();
  const content = tabContentMap[activeTab];

  return (
    <main className="home-main">
      <div className="stats-row">
        <div className="stat-item">
          <span className="stat-text">存储设备</span>
          <span className="stat-num">0</span>
        </div>
        <div className="stat-item">
          <span className="stat-text">存储服务器设备</span>
          <span className="stat-num">0</span>
        </div>
        <div className="stat-item">
          <span className="stat-text">AI存储设备</span>
          <span className="stat-num">0</span>
        </div>
      </div>

      <div className="add-row">
        <button className="btn-add" onClick={() => navigate('/device-list')}>
          <span>+</span>
          <span>添加设备</span>
        </button>
        <span className="add-tip">先添加需要操作的设备，即可在各个场景中直接选择这些设备，效率更高，更方便。</span>
      </div>

      <div className="tabs-row">
        <TabGroup
          tabs={tabKeys}
          labels={tabLabels}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        <a href="#" className="func-link" onClick={(e) => e.preventDefault()}>
          <span className="func-icon">☰</span>
          <span>功能管理</span>
        </a>
      </div>

      <div className="tab-content-area">
        {content.type === 'cards' && content.cards && (
          <FunctionCardGrid cards={content.cards} />
        )}
        {content.type === 'solution' && (
          <>
            {content.filterData && <SolutionFilter data={content.filterData} />}
            {content.cards && <FunctionCardGrid cards={content.cards} />}
          </>
        )}
        {content.type === 'announce' && content.announceData && (
          <AnnounceBlock data={content.announceData} />
        )}
      </div>

      <div className="bg-deco">
        <svg viewBox="0 0 700 600" xmlns="http://www.w3.org/2000/svg">
          <polygon points="350,60 520,160 520,360 350,460 180,360 180,160" fill="none" stroke="#e0e0e0" strokeWidth="1.2"/>
          <polygon points="350,100 480,180 480,340 350,420 220,340 220,180" fill="none" stroke="#e8e8e8" strokeWidth="1"/>
          <polygon points="350,140 440,200 440,320 350,380 260,320 260,200" fill="none" stroke="#f0f0f0" strokeWidth="0.8"/>
          <line x1="350" y1="60" x2="350" y2="460" stroke="#f0f0f0" strokeWidth="0.5"/>
          <line x1="180" y1="160" x2="520" y2="360" stroke="#f0f0f0" strokeWidth="0.5"/>
          <line x1="520" y1="160" x2="180" y2="360" stroke="#f0f0f0" strokeWidth="0.5"/>
          <polygon points="560,120 600,140 600,180 560,200 520,180 520,140" fill="none" stroke="#e8e8e8" strokeWidth="0.6"/>
          <polygon points="600,280 630,295 630,325 600,340 570,325 570,295" fill="none" stroke="#f0f0f0" strokeWidth="0.5"/>
        </svg>
      </div>

      <NotificationBanner />
    </main>
  );
}
