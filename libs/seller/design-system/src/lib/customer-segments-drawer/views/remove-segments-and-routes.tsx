import React from 'react';
import { AssignRouterCustomer, CustomerData } from '@zonofi/seller-rtk-store';
import { useRemoveSegmentsAndRoutes } from '../hooks/useRemoveSegmentsAndRoutes';
import { SegmentsAndRoutes } from '../components/segments-and-routes/segments-and-routes';
import { SearchSegment } from '../components/search-segments/search-segments';
import { Channel } from '../components/channel/channel';

interface RemoveSegmentsAndRoutesProps {
  selectedCustomers: AssignRouterCustomer[];
  refreshCustomerScreen?: () => void;
}
export const RemoveSegmentsAndRoutes: React.FC<
  RemoveSegmentsAndRoutesProps
> = ({ selectedCustomers, refreshCustomerScreen }) => {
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
  } = useRemoveSegmentsAndRoutes({ selectedCustomers, refreshCustomerScreen });
  return (
    <SegmentsAndRoutes
      tabs={tabs}
      selectedSegments={
        selectedCustomerSegmentChannels.length + selectedRouteChannels.length
      }
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
      onClearSelection={clearAllSelected}
      primaryBtnAction={removeCustomersFromChannel}
      isLoading={isRemovingCustomers}
      actionScreen="Remove"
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
                selectedTab === 0 ? 'routes' : 'segments',
                item.channelId,
                !isChecked
              )
            }
            isSelected={isChecked}
            name={item.channelName}
            id={item.channelId}
            key={item.channelId}
          />
        );
      })}
    </SegmentsAndRoutes>
  );
};
