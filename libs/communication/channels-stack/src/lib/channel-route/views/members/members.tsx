import React from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import { AllInclusiveTable, TableSkeleton } from '@zonofi/shared';
import './members.scss';
import { useAssignMembers } from '../../hooks/useAssignMembers';
import {
  ListInputItemOptions,
  StringInputItemOptions,
} from '@zonofi/seller-rtk-store';

interface MembersProps {
  channelId: string;
  selectedCustomerIds: string[];
  setSelectedCustomerIds: React.Dispatch<React.SetStateAction<string[]>>;
  selectedMemberIds: string[];
  setSelectedMemberIds: React.Dispatch<React.SetStateAction<string[]>>;
  refreshChannelData: boolean;
  setRefreshChannelData: React.Dispatch<React.SetStateAction<boolean>>;
  style?: React.CSSProperties;
}
export const Members: React.FC<MembersProps> = ({
  channelId,
  selectedCustomerIds,
  setSelectedCustomerIds,
  selectedMemberIds,
  setSelectedMemberIds,
  refreshChannelData,
  setRefreshChannelData,
  style,
}) => {
  const [selectedTab, setSelectedTab] = React.useState(0);
  const tabs = ['Customers', 'Your Team Members'];
  const {
    columns,
    columnsData,
    pagination,
    isLoading,
    searchData,
    isSearchDataLoading,
  } = useAssignMembers({
    channelId,
    selectedTab,
    selectedCustomerIds,
    setSelectedCustomerIds,
    selectedMemberIds,
    setSelectedMemberIds,
    refreshChannelData,
    setRefreshChannelData,
  });

  return (
    <div className="members-list-container" style={style}>
      {isLoading ? (
        <TableSkeleton columnCount={5} />
      ) : (
        <>
          <div style={{ paddingLeft: 4 }}>
            <CustomHeader
              left={['tabs']}
              right={['search', 'filter', 'pagination']}
              pagination={selectedTab === 0 ? pagination : undefined}
              filter={
                selectedTab === 0
                  ? {
                      listInputItemOptions: [
                        ListInputItemOptions.divisions,
                        ListInputItemOptions.groups,
                        ListInputItemOptions.customerStatus,
                        ListInputItemOptions.onboardingStatus,
                      ],
                      stringInputItemOptions: [
                        StringInputItemOptions.customerCode,
                        StringInputItemOptions.mobileNumber,
                      ],
                    }
                  : undefined
              }
              search={{
                placeholderText: 'Search by Name',
                searchActiveScreen: 'sendCampaignScreen',
                searchData,
                isLoading: isSearchDataLoading,
              }}
              tabs={{
                setSelectedTab: setSelectedTab,
                selectedTab: selectedTab,
                tabContent: tabs,
                tabStyles: {
                  borderTopLeftRadius: 50,
                  borderBottomLeftRadius: 50,
                  borderTopRightRadius: 50,
                  borderBottomRightRadius: 50,
                  marginLeft: 8,
                },
              }}
            />
          </div>
          <AllInclusiveTable
            columns={columns}
            data={columnsData}
            headerPaddingLeft={12}
            rowPaddingLeft={12}
            overrideCellWidth={true}
            tableContainerStyles={{ overflow: 'scroll' }}
          />
        </>
      )}
    </div>
  );
};
