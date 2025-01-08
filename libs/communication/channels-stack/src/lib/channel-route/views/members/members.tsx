import React, { useMemo } from 'react';
import { CustomHeader, HeaderFeatures } from '@zonofi/seller-design-system';
import { AllInclusiveTable, TableSkeleton } from '@zonofi/shared';
import './members.scss';
import { useAssignMembers } from '../../hooks/useAssignMembers';
import {
  ListInputItemOptions,
  StringInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { MembersTableHeader } from './components/members-table-header';

interface MembersProps {
  channelId: string;
  selectedCustomerIds: string[];
  setSelectedCustomerIds: React.Dispatch<React.SetStateAction<string[]>>;
  selectedMemberIds: string[];
  setSelectedMemberIds: React.Dispatch<React.SetStateAction<string[]>>;
  refreshChannelData: boolean;
  style?: React.CSSProperties;
  isDetailsView?: boolean;
  membersToShow: 'all' | 'existing' | 'not-existing';
  setAddMembersModalDetails?: React.Dispatch<
    React.SetStateAction<{
      isOpen: boolean;
      membersType: 'customers' | 'teamMembers' | undefined;
    }>
  >;
  currentTab?: number;
  hideTabs?: boolean;
}
export const Members: React.FC<MembersProps> = ({
  channelId,
  selectedCustomerIds,
  setSelectedCustomerIds,
  selectedMemberIds,
  setSelectedMemberIds,
  refreshChannelData,
  style,
  isDetailsView,
  membersToShow,
  setAddMembersModalDetails,
  currentTab,
  hideTabs,
}) => {
  const [selectedTab, setSelectedTab] = React.useState(currentTab || 0);
  const tabs = ['Customers', 'Team Members'];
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
    membersToShow,
  });
  const headerLeftItems: HeaderFeatures[] = useMemo(
    () => (isDetailsView || hideTabs ? ['heading'] : ['tabs']),
    [isDetailsView]
  );
  return (
    <div className="members-list-container" style={style}>
      {isLoading ? (
        <TableSkeleton columnCount={5} />
      ) : (
        <>
          <div>
            {isDetailsView && (
              <MembersTableHeader
                tabs={tabs}
                selectedTab={selectedTab}
                setSelectedTab={setSelectedTab}
                buttonLabel={
                  tabs[selectedTab] === 'Customers'
                    ? 'Add Customers'
                    : 'Add Team Members'
                }
                onButtonClick={() => {
                  setAddMembersModalDetails?.({
                    isOpen: true,
                    membersType:
                      tabs[selectedTab] === 'Customers'
                        ? 'customers'
                        : 'teamMembers',
                  });
                }}
              />
            )}
            <CustomHeader
              left={headerLeftItems}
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
              tabs={
                isDetailsView
                  ? undefined
                  : {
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
                    }
              }
              containerStyle={{ paddingHorizontal: 16 }}
              heading={
                isDetailsView || hideTabs
                  ? {
                      text: selectedTab === 0 ? 'Customers' : 'Members',
                      fontSize: 16,
                    }
                  : undefined
              }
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
