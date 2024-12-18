import React from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import { AllInclusiveTable, TableSkeleton } from '@zonofi/shared';
import './members.scss';
import { useAssignMembers } from '../../hooks/useAssignMembers';

interface MembersProps {
  channelId: string;
  selectedCustomerIds: string[];
  setSelectedCustomerIds: React.Dispatch<React.SetStateAction<string[]>>;
  selectedMemberIds: string[];
  setSelectedMemberIds: React.Dispatch<React.SetStateAction<string[]>>;
  refreshChannelData: boolean;
  setRefreshChannelData: React.Dispatch<React.SetStateAction<boolean>>;
}
export const Members: React.FC<MembersProps> = ({
  channelId,
  selectedCustomerIds,
  setSelectedCustomerIds,
  selectedMemberIds,
  setSelectedMemberIds,
  refreshChannelData,
  setRefreshChannelData,
}) => {
  const [selectedTab, setSelectedTab] = React.useState(0);
  const tabs = ['Customers', 'Your Team Members'];
  const { columns, columnsData, pagination, isLoading } = useAssignMembers({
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
    <div className="members-list-container">
      {isLoading ? (
        <TableSkeleton columnCount={5} />
      ) : (
        <>
          <div style={{ paddingLeft: 4 }}>
            <CustomHeader
              left={['tabs']}
              right={['search', 'filter', 'pagination']}
              pagination={selectedTab === 0 ? pagination : undefined}
              filter={{}}
              search={{
                placeholderText: 'Search by Name',
                searchActiveScreen: 'sendCampaignScreen',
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
