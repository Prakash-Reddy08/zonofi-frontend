import React from 'react';
import './grow-dashboard-header.scss';
import { SHARED_SVGS, globalStyles, CustomSvg } from '@zonofi/shared';
import { SummaryTimeRangeSelector } from '../summary-time-range-selector/summary-time-range-selector';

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
  pinnedFunnelId?: string;
  onPinnedFunnelClick: (id: string) => void;
}

export const GrowDashboardHeader: React.FC<GrowDashboardHeaderProps> = ({
  activeTabId,
  setActiveTabId,
  setActiveTabName,
  tabs,
  isListView,
  setIsListView,
  showViewType,
  pinnedFunnelId,
  onPinnedFunnelClick,
}) => {
  const [showPinTab, setShowPinTab] = React.useState(false);
  const [showIcon, setShowIcon] = React.useState(false);
  return (
    <div className="grow-dashboard-header">
      <div
        className="grow-dashboard-header-options"
        onMouseEnter={() => {
          setShowIcon(true);
        }}
        onMouseLeave={() => {
          setShowIcon(false);
        }}
      >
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
        <div
          className={`grow-dashboard-header-settings ${
            showIcon || showPinTab ? 'show' : ''
          }`}
        >
          <CustomSvg
            svg={SHARED_SVGS.PinComponent}
            colors={{
              fill: showPinTab || showPinTab ? '#32a7e8' : '#000',
            }}
            width={20}
            height={20}
            onClick={() => {
              setShowPinTab((prev) => !prev);
            }}
          />
          {showPinTab && (
            <React.Fragment>
              <div className="grow-dashboard-header-manage-tabs">
                <div className="grow-dashboard-header-manage-tabs-header">
                  <div className="grow-dashboard-header-manage-tabs-header-title primary-font-semibold">
                    Pin Funnel
                  </div>
                  <img
                    src={SHARED_SVGS.CloseWhiteIcon}
                    className={`grow-dashboard-header-manage-tabs-header-close-button`}
                    onClick={() => {
                      setShowPinTab(false);
                    }}
                    width={16}
                    alt=""
                  />
                </div>

                <div className="grow-dashboard-header-manage-tabs-middle primary-font-regular seller-font-size-small">
                  <img src={SHARED_SVGS.InfoIcon} alt="" width={16} />
                  Pin any funnel to make it as first tab
                </div>
                <div className="grow-dashboard-header-manage-tabs-list primary-font-regular seller-font-size-regular">
                  {tabs.map((tab, index) => (
                    <div
                      className={`grow-dashboard-header-manage-tabs-list-item ${
                        index !== tabs.length - 1 && 'border-bottom'
                      }`}
                      key={tab.id}
                      onClick={() => onPinnedFunnelClick(tab.id)}
                    >
                      <img
                        src={
                          pinnedFunnelId === tab.id
                            ? SHARED_SVGS.PinnedIcon
                            : SHARED_SVGS.PaperPinBlack
                        }
                        alt=""
                        width={16}
                        height={16}
                      />
                      {tab.name}
                    </div>
                  ))}
                </div>
              </div>
              <div
                className="grow-dashboard-header-backdrop"
                onClick={() => {
                  setShowPinTab(false);
                  setShowIcon(false);
                  setActiveTabId('');
                }}
              />
            </React.Fragment>
          )}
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
              if (!tab) return;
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
      {!showViewType && <SummaryTimeRangeSelector />}
    </div>
  );
};
