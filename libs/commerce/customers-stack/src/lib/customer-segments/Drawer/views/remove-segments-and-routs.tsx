import React, { useState } from 'react';
import SegmentsAndRouts from '../components/segments-and-routs';
import { AddSegment } from '../components/add-segment';
import { SearchSegment } from '../components/search-segments';
import { useRemoveSegmentsAndRouts } from '../../hooks/useRemoveSegmentsAndRouts';
import { Channel } from '../components/channel';

export const RemoveSegmentsAndRouts = () => {
  const [selectedRouteChannels, setSelectedRouteChannels] = useState<string[]>(
    []
  );
  const [selectedCustomerSegmentChannels, setSelectedCustomerSegmentChannels] =
    useState<string[]>([]);

  const {
    clearAllSelected,
    selectedTab,
    setSelectedTab,
    tabs,
    onSearch,
    routeChannels,
    customerSegmentChannels,
  } = useRemoveSegmentsAndRouts({
    selectedRouteChannels,
    setSelectedRouteChannels,
    selectedCustomerSegmentChannels,
    setSelectedCustomerSegmentChannels,
  });
  return (
    <SegmentsAndRouts
      clearAll={clearAllSelected}
      tabs={tabs}
      selectedSegments={
        selectedCustomerSegmentChannels.length + selectedRouteChannels.length
      }
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
    >
      <SearchSegment onChange={onSearch} placeHolder="Hello" value="123" />
      {(selectedTab === 0 ? routeChannels : customerSegmentChannels).map(
        (item) => {
          return (
            <Channel
              onClick={() => {}}
              isSelected={false}
              name={item.name}
              id={item.id}
            />
          );
        }
      )}
    </SegmentsAndRouts>
  );
};
