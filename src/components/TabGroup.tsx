import type { TabKey } from '../types';

interface TabGroupProps {
  tabs: TabKey[];
  labels: Record<TabKey, string>;
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
}

export function TabGroup({ tabs, labels, activeTab, onTabChange }: TabGroupProps) {
  return (
    <div className="tab-group">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={`tab-item${tab === activeTab ? ' active' : ''}`}
          onClick={() => onTabChange(tab)}
        >
          {labels[tab]}
        </button>
      ))}
    </div>
  );
}
