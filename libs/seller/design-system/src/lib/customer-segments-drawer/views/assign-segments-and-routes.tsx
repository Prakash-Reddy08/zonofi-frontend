import React, { useCallback, useMemo } from 'react';

import {
  addToken,
  AssignRouterCustomer,
  Channel,
  CustomerGroupListItem,
  RootCustomerGroups,
} from '@zonofi/seller-rtk-store';
import { useAssignSegmentsAndRoutes } from '../hooks/useAssignSegmentsAndRoutes';
import { SegmentsAndRoutes } from '../components/segments-and-routes/segments-and-routes';
import { SearchOrAddSegment } from '../components/search-or-add-segment/search-or-add-segment';
import { SegmentGroup } from '../components/segment-group/segment-group';
import { EmptyViewNew, SHARED_PNGS } from '@zonofi/shared';
import { isEmpty } from 'lodash';

interface AssignSegmentsAndRoutesProps {
  selectedCustomers: AssignRouterCustomer[];
  refreshCustomerScreen?: () => void;
  type: 'assign' | 'remove';
  onClose: () => void;
  tab?: number;
  onSave?: ({
    selectedRoutes,
    selectedSegments,
  }?: {
    selectedSegments: CustomerGroupListItem[];

    selectedRoutes: CustomerGroupListItem[];
  }) => void;
  inviteId?: string;
  selectedRoutes?: string[];
  selectedSegments?: string[];
}
export const AssignSegmentsAndRoutes: React.FC<
  AssignSegmentsAndRoutesProps
> = ({
  selectedCustomers,
  refreshCustomerScreen,
  onClose,
  type,
  tab,
  onSave,
  inviteId,
  selectedRoutes = [],
  selectedSegments = [],
}) => {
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
  } = useAssignSegmentsAndRoutes({
    selectedCustomers,
    refreshCustomerScreen,
    tab,
    onClose,
    onSave,
    inviteIdExt: inviteId,
    selectedRoutes,
    selectedSegments,
  });

  console.log(
    'selectedRoutes, selectedSegments: ',
    selectedRoutes,
    selectedSegments
  );

  const renderTab = useMemo(() => {
    switch (selectedTab) {
      case 0:
        if (!isEmpty(routeFolders) || !isEmpty(routeGroups)) {
          return (
            <SegmentGroup
              folders={routeFolders}
              channels={routeGroups}
              selectedChannelIds={selectedRouteSegments}
              preSelectedChIds={selectedRoutes}
              toggleChecked={(id, select) =>
                toggleSelectedSegments('routes', id, select)
              }
            />
          );
        } else {
          return (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoRoutesImage}
              text={
                'You haven’t created any routes yet. Routes help organize customers by sales channels for better tracking and planning'
              }
              heading={'No Routes Available'}
              textContainerStyles={{
                width: '335px',
              }}
            />
          );
        }
      case 1:
        if (!isEmpty(segmentFolders) || !isEmpty(segmentGroups)) {
          return (
            <SegmentGroup
              folders={segmentFolders}
              channels={segmentGroups}
              selectedChannelIds={selectedCustomerSegments}
              preSelectedChIds={selectedSegments}
              toggleChecked={(id, select) =>
                toggleSelectedSegments('segments', id, select)
              }
            />
          );
        } else {
          return (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoSegmentsImage}
              text={
                'You haven’t created any customer segments yet. Segments help group customers based on type, behavior, or business priority'
              }
              heading={'No Segments Available'}
              textContainerStyles={{
                width: '335px',
              }}
            />
          );
        }
      default:
        return null;
    }
  }, [
    selectedTab,
    routeFolders,
    routeGroups,
    segmentFolders,
    segmentGroups,
    selectedRouteSegments,
    selectedRoutes,
    selectedCustomerSegments,
    selectedSegments,
  ]);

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
      preSelectedSegmentIds={selectedSegments}
      preSelectedRoutesIds={selectedSegments}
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
      {renderTab}
    </SegmentsAndRoutes>
  );
};
