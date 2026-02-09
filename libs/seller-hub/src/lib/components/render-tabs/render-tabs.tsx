import React from 'react';
import './render-tabs.scss';

export interface Tabs {
  title: string;
  icon?: React.ReactNode;
}

interface RenderTabsProps {
  tabs: Tabs[];
  selectedTab: number;
  onTabSelected: (tabIndex: number) => void;
}

export const RenderTabs: React.FC<RenderTabsProps> = ({
  tabs,
  selectedTab,
  onTabSelected,
}) => {
  return (
    <div className="render-tabs">
      {tabs?.map((tab, idx) => (
        <div
          className={`render-tabs-tab ${selectedTab === idx ? 'active' : ''}`}
          onClick={() => onTabSelected(idx)}
          key={idx}
        >
          {tab?.icon}
          <span
            className={`render-tabs-tab-text font-semibold ${
              selectedTab === idx ? 'active' : ''
            }`}
          >
            {tab.title}
          </span>
        </div>
      ))}
    </div>
  );
};
