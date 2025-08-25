import React from 'react';
import './threads-dashboard-header.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';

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

        {/* <div className="threads-dashboard-header-options-filters">
          <div className="threads-dashboard-header-options-filters-search">
            <COMMS_SVGS.Search />
          </div>
          <div className="threads-dashboard-header-options-filters-download">
            <img src={SHARED_SVGS.Download} alt="dow" />
          </div>
          <div className="threads-dashboard-header-options-filters-calender">
            <img src={SHARED_SVGS.CalendarIcon} alt="calender" />
            <div className="vertical-divider" />
            <div className="threads-dashboard-header-options-filters-calender-selected-range primary-font-regular">
              12/10/2021 - 12/10/2021
            </div>
          </div>
          <div className="vertical-divider" />
          <div className="threads-dashboard-header-options-filters-info">
            <div className="threads-dashboard-header-options-filters-info-keyboard">
              <COMMS_SVGS.Keyboard />
            </div>
            <div className="threads-dashboard-header-options-filters-info-help">
              <COMMS_SVGS.Keyboard />
            </div>
          </div>
          <div className="vertical-divider" />
          <div className="threads-dashboard-header-options-filters-view-mode primary-font-regular">
            Kanban
            <img src={COMMS_SVGS.KanbanMenu} alt="" />
          </div>
        </div> */}
      </div>
    </div>
  );
};
