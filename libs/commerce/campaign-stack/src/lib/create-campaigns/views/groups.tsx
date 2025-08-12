import React from 'react';
import { useGroups } from '../hooks/useGroups';

import { SHARED_SVGS, globalStyles } from '@zonofi/shared';

import { CustomHeader } from '@zonofi/seller-design-system';

import { CampaignDataProps, SiftScreenEnum } from '@zonofi/seller-rtk-store';
import { GroupsPanel } from './groups-panel';
import '../create-campaign.scss';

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
    },
  );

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
      <div
        className="campaign-groups-module-screen"
        style={{ ...(fromCreate ? { ...globalStyles.mR0 } : {}) }}
      >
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
      </div>
    </div>
  );
};
