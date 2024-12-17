import React, { useState } from 'react';
import { useAssignSegmentsAndRouts } from '../../hooks/useAssignSegmentsAndRouts';
import SegmentsAndRouts from '../components/segments-and-routs';
import { SegmentGroup } from '../components/segment-group';
import { SearchOrAddSegment } from '../components/search-or-add-segment';
import { CustomerData } from '@zonofi/seller-rtk-store';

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
  } = useAssignSegmentsAndRouts({ selectedCustomers });
  return (
    <SegmentsAndRouts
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
        onAddRoute={() => {}}
        isAdding={false}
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
    </SegmentsAndRouts>
  );
};
