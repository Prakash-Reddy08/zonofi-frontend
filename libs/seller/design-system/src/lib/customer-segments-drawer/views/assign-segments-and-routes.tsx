import React from 'react';

import {
  addToken,
  AssignRouterCustomer,
  Channel,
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
  }: {
    selectedSegments: Channel[];
    selectedRoutes: Channel[];
  }) => void;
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
}) => {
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
    onClose,
    onSave,
  });
  console.log('routes: ', routes?.subFolders, routes?.channels);
  console.log(
    'segments: ',
    customerSegments?.subFolders,
    customerSegments?.channels
  );

  const renderTab = () => {
    switch (selectedTab) {
      case 0:
        if (
          (routes && !isEmpty(routes?.subFolders)) ||
          !isEmpty(routes?.channels)
        ) {
          return (
            <SegmentGroup
              folders={routes?.subFolders}
              channels={routes?.channels}
              selectedChannelIds={selectedRouteSegments}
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
        if (
          (customerSegments && !isEmpty(customerSegments?.subFolders)) ||
          !isEmpty(customerSegments?.channels)
        ) {
          return (
            <SegmentGroup
              folders={customerSegments?.subFolders}
              channels={customerSegments?.channels}
              selectedChannelIds={selectedCustomerSegments}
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
  };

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
      {renderTab()}
    </SegmentsAndRoutes>
  );
};
