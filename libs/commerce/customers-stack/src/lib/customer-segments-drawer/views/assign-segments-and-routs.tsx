import React from 'react';

import { CustomerData } from '@zonofi/seller-rtk-store';
import { useAssignSegmentsAndRouts } from '../hooks/useAssignSegmentsAndRouts';
import { SegmentsAndRoutes } from '../components/segments-and-routes/segments-and-routs';
import { SearchOrAddSegment } from '../components/search-or-add-segment/search-or-add-segment';
import { SegmentGroup } from '../components/segment-group/segment-group';

interface AssignSegmentsAndRoutsProps {
  selectedCustomers: CustomerData[];
}
export const AssignSegmentsAndRouts: React.FC<AssignSegmentsAndRoutsProps> = ({
  selectedCustomers,
}) => {
  const {
    clearAllSelected,
    routs,
    customerSegments,
    selectedTab,
    setSelectedTab,
    tabs,
    onSearch,
    searchText,
    selectedRouteSegments,
    selectedCustomerSegments,
    toggleSelectedSegments,
    addCustomersToChannels,
    isAssigningCustomers,
    createNewChannel,
    createChannelResponse,
  } = useAssignSegmentsAndRouts({ selectedCustomers });
  return (
    <SegmentsAndRoutes
      tabs={tabs}
      selectedSegments={
        selectedRouteSegments.length + selectedCustomerSegments.length
      }
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
      onClearSelection={clearAllSelected}
      isLoading={isAssigningCustomers}
      primaryBtnAction={addCustomersToChannels}
    >
      <SearchOrAddSegment
        onSearch={onSearch}
        onAddRoute={createNewChannel}
        isAdding={createChannelResponse.isLoading}
        searchText={searchText}
        selectedTab={selectedTab}
      />
      {selectedTab === 0 && routs ? (
        <SegmentGroup
          folders={routs.subFolders}
          channels={routs.channels}
          selectedChannelIds={selectedRouteSegments}
          toggleChecked={(id, select) =>
            toggleSelectedSegments('routs', id, select)
          }
        />
      ) : selectedTab === 1 && customerSegments ? (
        <SegmentGroup
          folders={customerSegments.subFolders}
          channels={customerSegments.channels}
          selectedChannelIds={selectedCustomerSegments}
          toggleChecked={(id, select) =>
            toggleSelectedSegments('segments', id, select)
          }
        />
      ) : null}
    </SegmentsAndRoutes>
  );
};
