import React from 'react';
import { useGroups } from '../hooks/useGroups';

import { CustomFooter, SHARED_SVGS, globalStyles } from '@zonofi/shared';

import { CustomHeader } from '@zonofi/seller-design-system';

import { CampaignDataProps, SiftScreenEnum } from '@zonofi/seller-rtk-store';
import { GroupsPanel } from './groups-panel';
import '../create-campaign.scss';
import { GetString } from '@zonofi/zo-components';

interface GroupsScreenProps {
  customerSegmentIds?: string[];
  routeIds?: string[];
  onChange: (key: string, val: any) => void;
  selectedTab?: number;
  fromCreate?: boolean;
  onClose?: () => void;
}

export const GroupsScreen: React.FC<GroupsScreenProps> = ({
  customerSegmentIds,
  routeIds,
  onChange,
  selectedTab,
  fromCreate,
  onClose,
}) => {
  const { tabs, foldersData, onKeyEnter, onClearSearch, searchKey } = useGroups(
    {
      selectedTab,
    }
  );

  const ids = selectedTab === 1 ? (customerSegmentIds ?? []) : (routeIds ?? []);

  const renderColseIcon = () => (
    <div
      className="create-campaign-drawer-header-coin-close-btn"
      style={{ ...globalStyles.mR14 }}
    >
      <SHARED_SVGS.CloseCross
        onClick={() => onClose && onClose()}
        style={{ width: '16px', height: '16px', cursor: 'pointer' }}
      />
    </div>
  );

  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexColumn,
        overflow: 'hidden',
        flex: 1,
      }}
    >
      <div className="campaign-groups-module-screen" style={{ height: '100%' }}>
        <div
          style={{
            ...globalStyles.pR12,
            ...globalStyles.pL12,
            boxSizing: 'border-box',
          }}
        >
          <CustomHeader
            left={fromCreate ? ['newTabs'] : ['heading']}
            right={['search', 'break', 'filter']}
            heading={
              !fromCreate
                ? {
                    text: `Search and Select ${
                      selectedTab === 1 ? 'Segments' : 'Routes'
                    }`,
                    fontSize: 16,
                  }
                : { text: '' }
            }
            tabs={{
              setSelectedTab: (e) => {
                onChange('selectedTab', e);
              },
              selectedTab: selectedTab ?? 0,
              tabContent: tabs,
              tabButtonContainerStyles: {
                paddingLeft: 0,
                marginLeft: 0,
                paddingBottom: 0,
              },
              tabTextStyle: {
                fontSize: '16px',
                lineHeight: '22px',
              },
              tabButtonStyle: {
                minWidth: '195px',
                height: '58px',
              },
              tabHeight: 58,
              changeHoverState: true,
            }}
            filter={{
              listInputItemOptions: [],
            }}
            search={{
              handleKeyEnter: onKeyEnter,
              onCancelSearch: onClearSearch,
              searchData: [],
              showSearchCard: false,
              isLoading: false,
              showEnterIcon: true,
              placeholderText: 'Search by Segment Name',
            }}
            SiftScreenType={SiftScreenEnum.GROUPS_SCREEN}
            extraJSXElements={[renderColseIcon()]}
          />
        </div>

        <GroupsPanel
          foldersData={foldersData}
          searchText={searchKey || ''}
          groupIds={[...(customerSegmentIds ?? []), ...(routeIds ?? [])]}
          onChange={onChange}
          customerSegmentIds={customerSegmentIds}
          routeIds={routeIds}
          selectedTab={selectedTab}
        />
        {ids?.length > 0 && (
          <CustomFooter
            customInnerStyles={{
              paddingLeft: 16,
              paddingRight: 16,
              paddingTop: 8,
              paddingBottom: 8,
            }}
            marginLeft={'0px'}
            left={
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <GetString
                  text={`${ids?.length} ${
                    selectedTab === 1 ? 'customer segments' : 'routes'
                  } Selected`}
                  fontColor="#FFFFFF"
                  fontSize="14px"
                  fontStyle="regular"
                  style={{ marginRight: 6 }}
                />
                <div
                  onClick={() => {
                    if (selectedTab === 1) {
                      onChange('customerSegmentIds', []);
                    } else if (selectedTab === 2) {
                      onChange('routeIds', []);
                    }
                  }}
                  style={{ cursor: 'ponter' }}
                >
                  <GetString
                    text={'Clear Selection'}
                    fontColor="#DD360C"
                    fontSize="14px"
                    fontStyle="regular"
                    style={{
                      cursor: 'pointer',
                    }}
                  />
                </div>
              </div>
            }
            right={<div />}
          />
        )}
      </div>
    </div>
  );
};
