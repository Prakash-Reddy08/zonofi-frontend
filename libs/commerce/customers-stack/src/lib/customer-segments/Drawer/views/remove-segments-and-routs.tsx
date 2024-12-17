import React, { useState } from 'react';
import SegmentsAndRouts from '../components/segments-and-routs';
import { AddSegment } from '../components/add-segment';
import { SearchSegment } from '../components/search-segments';
import { useRemoveSegmentsAndRouts } from '../../hooks/useRemoveSegmentsAndRouts';
import { Channel } from '../components/channel';
import { CustomerData } from '@zonofi/seller-rtk-store';

interface RemoveSegmentsAndRoutsProps {
  selectedCustomers: CustomerData[];
}
export const RemoveSegmentsAndRouts: React.FC<RemoveSegmentsAndRoutsProps> = ({
  selectedCustomers,
}) => {
  const {
    clearAllSelected,
    selectedTab,
    setSelectedTab,
    tabs,
    onSearch,
    routeChannels,
    customerSegmentChannels,
    searchText,
    selectedCustomerSegmentChannels,
    selectedRouteChannels,
    toggleSelectedSegments,
    removeCustomersFromChannel,
    isRemovingCustomers,
  } = useRemoveSegmentsAndRouts({ selectedCustomers });
  return (
    <SegmentsAndRouts
      tabs={tabs}
      selectedSegments={
        selectedCustomerSegmentChannels.length + selectedRouteChannels.length
      }
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
      onClearSelection={clearAllSelected}
      primaryBtnAction={removeCustomersFromChannel}
      isLoading={isRemovingCustomers}
    >
      <SearchSegment
        onChange={onSearch}
        placeHolder="Search Channel"
        value={searchText}
      />
      {(selectedTab === 0
        ? routeChannels || []
        : customerSegmentChannels || []
      ).map((item) => {
        const isChecked =
          selectedTab === 0
            ? selectedRouteChannels.includes(item.channelId)
            : selectedCustomerSegmentChannels.includes(item.channelId);
        return (
          <Channel
            onClick={() =>
              toggleSelectedSegments(
                selectedTab === 0 ? 'routs' : 'segments',
                item.channelId,
                !isChecked
              )
            }
            isSelected={isChecked}
            name={item.channelName}
            id={item.channelId}
          />
        );
      })}
    </SegmentsAndRouts>
  );
};
