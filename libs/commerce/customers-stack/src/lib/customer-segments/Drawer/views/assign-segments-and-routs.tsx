import React, { useState } from 'react';
import { useAssignSegmentsAndRouts } from '../../hooks/useAssignSegmentsAndRouts';
import SegmentsAndRouts from '../components/segments-and-routs';
import { SegmentGroup } from '../components/segment-group';
import { SearchOrAddSegment } from '../components/search-or-add-segment';

export const AssignSegmentsAndRouts = () => {
  const [selectedRouteSegments, setSelectedRouteSegments] = useState<string[]>(
    []
  );
  const [selectedCustomerSegments, setSelectedCustomerSegments] = useState<
    string[]
  >([]);

  const {
    clearAllSelected,
    routs,
    customerSegments,
    selectedTab,
    setSelectedTab,
    tabs,
    onSearch,
    searchText,
  } = useAssignSegmentsAndRouts({
    selectedRouteSegments,
    setSelectedRouteSegments,
    selectedCustomerSegments,
    setSelectedCustomerSegments,
  });
  return (
    <SegmentsAndRouts
      tabs={tabs}
      selectedSegments={
        selectedRouteSegments.length + selectedCustomerSegments.length
      }
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
    >
      <SearchOrAddSegment
        onSearch={onSearch}
        onAddRoute={() => {}}
        isAdding={false}
        searchText={searchText}
        selectedTab={selectedTab}
      />
      <SegmentGroup folders={selectedTab === 0 ? routs : customerSegments} />
    </SegmentsAndRouts>
  );
};
