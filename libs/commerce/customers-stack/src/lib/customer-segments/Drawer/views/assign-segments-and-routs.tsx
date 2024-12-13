import React, { useState } from 'react';
import { useAssignSegmentsAndRouts } from '../../hooks/useAssignSegmentsAndRouts';
import SegmentsAndRouts from '../components/segments-and-routs';
import { AddSegment } from '../components/add-segment';
import { SegmentGroup } from '../components/segment-group';
import { SearchSegment } from '../components/search-segments';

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
  } = useAssignSegmentsAndRouts({
    selectedRouteSegments,
    setSelectedRouteSegments,
    selectedCustomerSegments,
    setSelectedCustomerSegments,
  });
  return (
    <SegmentsAndRouts
      clearAll={clearAllSelected}
      tabs={tabs}
      selectedSegments={
        selectedRouteSegments.length + selectedCustomerSegments.length
      }
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
    >
      <SearchSegment onChange={onSearch} placeHolder="Hello" value="123" />
      <AddSegment />
      <SegmentGroup folders={selectedTab === 0 ? routs : customerSegments} />
    </SegmentsAndRouts>
  );
};
