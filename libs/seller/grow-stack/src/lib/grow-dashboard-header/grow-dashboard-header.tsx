import React from 'react';
import './grow-dashboard-header.scss';

export interface GrowDashboardTabs {
  id: string;
  name: string;
  sequence: number;
}
interface GrowDashboardHeaderProps {
  activeTabId: string;
  setActiveTabId: (val: string) => void;
  tabs: GrowDashboardTabs[];
}

export const GrowDashboardHeader: React.FC<GrowDashboardHeaderProps> = ({
  activeTabId,
  setActiveTabId,
  tabs,
}) => {
  return (
    <div className="grow-dashboard-header">
      <span className="grow-dashboard-header-title primary-font-semibold">
        Grow Dashboard
      </span>
      <div className="grow-dashboard-header-options">
        <div className="grow-dashboard-header-options-tabs">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`grow-dashboard-header-options-tab ${
                activeTabId === tab.id &&
                'grow-dashboard-header-options-tab-active primary-font-semibold'
              }`}
              onClick={() => setActiveTabId(tab.id)}
            >
              {tab.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
