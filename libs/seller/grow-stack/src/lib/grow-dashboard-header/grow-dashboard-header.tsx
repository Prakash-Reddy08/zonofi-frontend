import React from 'react';
import './grow-dashboard-header.scss';
import { SHARED_SVGS, globalStyles, CustomSvg } from '@zonofi/shared';

export interface GrowDashboardTabs {
  id: string;
  name: string;
  sequence: number;
}
interface GrowDashboardHeaderProps {
  activeTabId: string;
  setActiveTabId: (val: string) => void;
  setActiveTabName: (val: string) => void;
  tabs: GrowDashboardTabs[];
  setIsListView: (val: boolean) => void;
  isListView: boolean;
  showViewType: boolean;
}

export const GrowDashboardHeader: React.FC<GrowDashboardHeaderProps> = ({
  activeTabId,
  setActiveTabId,
  setActiveTabName,
  tabs,
  isListView,
  setIsListView,
  showViewType,
}) => {
  return (
    <div className="grow-dashboard-header">
      <div className="grow-dashboard-header-options">
        <div className="grow-dashboard-header-options-tabs">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`grow-dashboard-header-options-tab ${
                activeTabId === tab.id &&
                'grow-dashboard-header-options-tab-active primary-font-semibold'
              }`}
              onClick={() => {
                setActiveTabId(tab.id);
                setActiveTabName(tab?.name);
                if (tab.name === 'Conversations') {
                  setIsListView?.(true);
                } else {
                  setIsListView?.(false);
                }
              }}
            >
              {tab.name}
            </div>
          ))}
        </div>
      </div>

      {showViewType && (
        <div style={{ width: 72, height: 36, ...globalStyles.displayFlex }}>
          <div
            style={{
              width: '50%',
              height: '100%',
              borderRadius: '6px 0px 0px 6px',
              cursor: 'pointer',
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenterJcCenter,
              border: '1px solid #D9D9D9',
              backgroundColor: !isListView ? '#32A7E8' : 'transparent',
            }}
            onClick={() => {
              setIsListView && setIsListView(false);
              const tab = tabs[0].name !== 'Conversations' ? tabs[0] : tabs[1];
              setActiveTabId(tab.id);
              setActiveTabName(tab.name);
            }}
          >
            <img
              src={
                !isListView
                  ? SHARED_SVGS.GridViewWhite
                  : SHARED_SVGS.GridViewBlack
              }
              alt={''}
            />
          </div>
          <div
            style={{
              width: '50%',
              height: '100%',
              borderRadius: '0px 6px 6px 0px',
              cursor: 'pointer',
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenterJcCenter,
              border: '1px solid #D9D9D9',
              backgroundColor: isListView ? '#32A7E8' : 'transparent',
            }}
            onClick={() => {
              setIsListView && setIsListView(true);
              const tab = tabs.find((tab) => tab.name === 'Conversations');
              setActiveTabId(tab?.id);
              setActiveTabName(tab?.name);
            }}
          >
            <CustomSvg
              svg={SHARED_SVGS.ListViewComp}
              colors={{
                fill: isListView ? '#fff' : '#000',
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
