import React from 'react';
import './threads-dashboard-header.scss';

interface ThreadsDashboardHeaderProps {
  activeTab: number;
  setActiveTab: (val: number) => void;
}

export const ThreadsDashboardHeader: React.FC<ThreadsDashboardHeaderProps> = ({
  activeTab,
  setActiveTab,
}) => {
  return (
    <div className="threads-dashboard-header">
      <span className="threads-dashboard-header-title primary-font-semibold">
        Threads Dashboard
      </span>
      <div className="threads-dashboard-header-options">
        <div className="threads-dashboard-header-options-tabs">
          <div
            className={`threads-dashboard-header-options-tab ${
              activeTab === 1 &&
              'threads-dashboard-header-options-tab-active primary-font-semibold'
            }`}
            onClick={() => setActiveTab(1)}
          >
            All
          </div>
          <div
            className={`threads-dashboard-header-options-tab ${
              activeTab === 2 &&
              'threads-dashboard-header-options-tab-active primary-font-semibold'
            }`}
            onClick={() => setActiveTab(2)}
          >
            Campaign
          </div>
          <div
            className={`threads-dashboard-header-options-tab ${
              activeTab === 3 &&
              'threads-dashboard-header-options-tab-active primary-font-semibold'
            }`}
            onClick={() => setActiveTab(3)}
          >
            Order
          </div>
        </div>

        <div className="threads-dashboard-header-options-filters"></div>
      </div>
    </div>
  );
};
