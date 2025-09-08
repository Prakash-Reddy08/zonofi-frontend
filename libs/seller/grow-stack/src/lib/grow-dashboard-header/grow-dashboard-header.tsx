import React from 'react';
import './grow-dashboard-header.scss';

interface GrowDashboardHeaderProps {
  activeTab: number;
  setActiveTab: (val: number) => void;
}

export const GrowDashboardHeader: React.FC<GrowDashboardHeaderProps> = ({
  activeTab,
  setActiveTab,
}) => {
  return (
    <div className="grow-dashboard-header">
      <span className="grow-dashboard-header-title primary-font-semibold">
        Grow Dashboard
      </span>
      <div className="grow-dashboard-header-options">
        <div className="grow-dashboard-header-options-tabs">
          <div
            className={`grow-dashboard-header-options-tab ${
              activeTab === 1 &&
              'grow-dashboard-header-options-tab-active primary-font-semibold'
            }`}
            onClick={() => setActiveTab(1)}
          >
            Sales
          </div>
          <div
            className={`grow-dashboard-header-options-tab ${
              activeTab === 2 &&
              'grow-dashboard-header-options-tab-active primary-font-semibold'
            }`}
            onClick={() => setActiveTab(2)}
          >
            Marketing
          </div>
          <div
            className={`grow-dashboard-header-options-tab ${
              activeTab === 3 &&
              'grow-dashboard-header-options-tab-active primary-font-semibold'
            }`}
            onClick={() => setActiveTab(3)}
          >
            Conversation
          </div>
        </div>

        {/* <div className="grow-dashboard-header-options-filters">
          <div className="grow-dashboard-header-options-filters-search">
            <COMMS_SVGS.Search />
          </div>
          <div className="grow-dashboard-header-options-filters-download">
            <img src={SHARED_SVGS.Download} alt="dow" />
          </div>
          <div className="grow-dashboard-header-options-filters-calender">
            <img src={SHARED_SVGS.CalendarIcon} alt="calender" />
            <div className="vertical-divider" />
            <div className="grow-dashboard-header-options-filters-calender-selected-range primary-font-regular">
              12/10/2021 - 12/10/2021
            </div>
          </div>
          <div className="vertical-divider" />
          <div className="grow-dashboard-header-options-filters-info">
            <div className="grow-dashboard-header-options-filters-info-keyboard">
              <COMMS_SVGS.Keyboard />
            </div>
            <div className="grow-dashboard-header-options-filters-info-help">
              <COMMS_SVGS.Keyboard />
            </div>
          </div>
          <div className="vertical-divider" />
          <div className="grow-dashboard-header-options-filters-view-mode primary-font-regular">
            Kanban
            <img src={COMMS_SVGS.KanbanMenu} alt="" />
          </div>
        </div> */}
      </div>
    </div>
  );
};
