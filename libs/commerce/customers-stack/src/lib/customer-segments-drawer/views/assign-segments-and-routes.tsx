import React from 'react';

import { AssignRouterCustomer } from '@zonofi/seller-rtk-store';
import { useAssignSegmentsAndRoutes } from '../hooks/useAssignSegmentsAndRoutes';
import { SegmentsAndRoutes } from '../components/segments-and-routes/segments-and-routes';
import { SearchOrAddSegment } from '../components/search-or-add-segment/search-or-add-segment';
import { SegmentGroup } from '../components/segment-group/segment-group';

interface AssignSegmentsAndRoutesProps {
  selectedCustomers: AssignRouterCustomer[];
  refreshCustomerScreen?: () => void;
  type: 'assign' | 'remove';
  onClose: () => void;
}
export const AssignSegmentsAndRoutes: React.FC<
  AssignSegmentsAndRoutesProps
> = ({ selectedCustomers, refreshCustomerScreen, onClose, type }) => {
  const {
    clearAllSelected,
    selectedTab,
    setSelectedTab,
    tabs,
    searchText,
    setSearchText,
    setAddText,
    addText,
    selectedRouteSegments,
    selectedCustomerSegments,
    toggleSelectedSegments,
    addCustomersToChannels,
    isAssigningCustomers,
    createNewChannel,
    creatingNewChannel,
    routeFolders,
    routeGroups,
    segmentFolders,
    segmentGroups,
  } = useAssignSegmentsAndRoutes({ selectedCustomers, refreshCustomerScreen });
  return (
    <SegmentsAndRoutes
      tabs={tabs}
      selectedRoutes={selectedRouteSegments?.length}
      selectedCustomerSegments={selectedCustomerSegments?.length}
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
      onClearSelection={clearAllSelected}
      isLoading={isAssigningCustomers}
      primaryBtnAction={addCustomersToChannels}
      onClose={onClose}
      type={type}
    >
      <SearchOrAddSegment
        setSearchText={setSearchText}
        setAddText={setAddText}
        addText={addText}
        onAddRoute={createNewChannel}
        isAdding={creatingNewChannel}
        searchText={searchText}
        selectedTab={selectedTab}
      />
      {selectedTab === 0 && routeFolders ? (
        <SegmentGroup
          folders={routeFolders}
          channels={routeGroups}
          selectedChannelIds={selectedRouteSegments}
          toggleChecked={(id, select) =>
            toggleSelectedSegments('routes', id, select)
          }
        />
      ) : selectedTab === 1 && segmentFolders ? (
        <SegmentGroup
          folders={segmentFolders}
          channels={segmentGroups}
          selectedChannelIds={selectedCustomerSegments}
          toggleChecked={(id, select) =>
            toggleSelectedSegments('segments', id, select)
          }
        />
      ) : null}
    </SegmentsAndRoutes>
  );
};
