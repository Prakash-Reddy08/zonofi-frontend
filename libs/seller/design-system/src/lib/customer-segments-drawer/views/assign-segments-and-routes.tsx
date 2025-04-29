import React from 'react';

import {
  addToken,
  AssignRouterCustomer,
  CustomerData,
} from '@zonofi/seller-rtk-store';
import { useAssignSegmentsAndRoutes } from '../hooks/useAssignSegmentsAndRoutes';
import { SegmentsAndRoutes } from '../components/segments-and-routes/segments-and-routes';
import { SearchOrAddSegment } from '../components/search-or-add-segment/search-or-add-segment';
import { SegmentGroup } from '../components/segment-group/segment-group';

interface AssignSegmentsAndRoutesProps {
  selectedCustomers: AssignRouterCustomer[];
  refreshCustomerScreen?: () => void;
  type: 'assign' | 'remove';
  onClose: () => void;
  tab?: number;
}
export const AssignSegmentsAndRoutes: React.FC<
  AssignSegmentsAndRoutesProps
> = ({ selectedCustomers, refreshCustomerScreen, onClose, type, tab }) => {
  const {
    clearAllSelected,
    routes,
    customerSegments,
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
  } = useAssignSegmentsAndRoutes({
    selectedCustomers,
    refreshCustomerScreen,
    tab,
    onClose
  });
  return (
    <SegmentsAndRoutes
      tabs={tabs}
      selectedRoutes={selectedRouteSegments.length}
      selectedCustomerSegments={selectedCustomerSegments.length}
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
      {selectedTab === 0 && routes ? (
        <SegmentGroup
          folders={routes.subFolders}
          channels={routes.channels}
          selectedChannelIds={selectedRouteSegments}
          toggleChecked={(id, select) =>
            toggleSelectedSegments('routes', id, select)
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
