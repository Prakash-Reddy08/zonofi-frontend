import React from 'react';
import { useGroups } from '../hooks/useGroups';

import { globalStyles } from '@zonofi/shared';

import { CustomHeader } from '@zonofi/seller-design-system';

import { CampaignDataProps, SiftScreenEnum } from '@zonofi/seller-rtk-store';
import { GroupsPanel } from './groups-panel';
import '../create-campaign.scss';

interface GroupsScreenProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
}

export const GroupsScreen: React.FC<GroupsScreenProps> = ({
  campaignData,
  onChange,
}) => {
  const { tabs, foldersData, onKeyEnter, onClearSearch, searchKey } = useGroups(
    {
      campaignData,
      onChange,
    }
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
      <div className="campaign-groups-module-screen">
        <div
          style={{
            ...globalStyles.pR12,
            ...globalStyles.pL12,
            boxSizing: 'border-box',
          }}
        >
          <CustomHeader
            left={['newTabs']}
            right={['search', 'break', 'filter']}
            tabs={{
              setSelectedTab: (e) => {
                onChange('selectedTab', e);
              },
              selectedTab: campaignData?.selectedTab ?? 0,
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
          />
        </div>

        <GroupsPanel
          foldersData={foldersData}
          searchText={searchKey || ''}
          groupIds={[
            ...(campaignData?.customerSegmentIds ?? []),
            ...(campaignData?.routeIds ?? []),
          ]}
          onChange={onChange}
          campaignData={campaignData}
        />
      </div>
    </div>
  );
};
