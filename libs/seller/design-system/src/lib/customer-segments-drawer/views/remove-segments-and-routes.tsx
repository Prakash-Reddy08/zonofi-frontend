import React from 'react';
import { AssignRouterCustomer, CustomerData } from '@zonofi/seller-rtk-store';
import { useRemoveSegmentsAndRoutes } from '../hooks/useRemoveSegmentsAndRoutes';
import { SegmentsAndRoutes } from '../components/segments-and-routes/segments-and-routes';
import { SearchSegment } from '../components/search-segments/search-segments';
import { Channel } from '../components/channel/channel';

interface RemoveSegmentsAndRoutesProps {
  selectedCustomers: AssignRouterCustomer[];
  refreshCustomerScreen?: () => void;
  type: 'assign' | 'remove';
  onClose: () => void;
  onSave?: () => void;
  inviteId?: string;
  tab?: number;
}
export const RemoveSegmentsAndRoutes: React.FC<
  RemoveSegmentsAndRoutesProps
> = ({
  selectedCustomers,
  refreshCustomerScreen,
  onClose,
  type,
  onSave = () => {},
  inviteId = '',
  tab = 0,
}) => {
  const {
    clearAllSelected,
    selectedTab,
    setSelectedTab,
    tabs,
    onSearch,
    routeChannels,
    customerSegmentChannels,
    customerLifecycleChannels,
    searchText,
    selectedCustomerSegmentChannels,
    selectedCustomerLifecycleChannels,
    selectedRouteChannels,
    toggleSelectedSegments,
    removeCustomersFromChannel,
    isRemovingCustomers,
  } = useRemoveSegmentsAndRoutes({
    selectedCustomers,
    refreshCustomerScreen,
    inviteIdExt: inviteId,
    onSave,
    tab,
  });
  return (
    <SegmentsAndRoutes
      tabs={tabs}
      selectedRoutes={selectedRouteChannels.length}
      selectedCustomerSegments={selectedCustomerSegmentChannels.length}
      selectedCustomerLifecycles={selectedCustomerLifecycleChannels.length}
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
      onClearSelection={clearAllSelected}
      primaryBtnAction={removeCustomersFromChannel}
      isLoading={isRemovingCustomers}
      actionScreen="Remove"
      onClose={onClose}
      type={type}
    >
      <SearchSegment
        onChange={onSearch}
        placeHolder="Search Channel"
        value={searchText}
      />
      {(selectedTab === 0
        ? routeChannels || []
        : selectedTab === 1
          ? customerSegmentChannels || []
          : customerLifecycleChannels || []
      ).map((item) => {
        const isChecked =
          selectedTab === 0
            ? selectedRouteChannels.includes(item.id)
            : selectedTab === 1
              ? selectedCustomerSegmentChannels.includes(item.id)
              : selectedCustomerLifecycleChannels.includes(item.id);
        return (
          <Channel
            onClick={() =>
              toggleSelectedSegments(
                selectedTab === 0
                  ? 'routes'
                  : selectedTab === 1
                    ? 'segments'
                    : 'lifecycle',
                item.id,
                !isChecked
              )
            }
            isSelected={isChecked}
            name={item.name}
            id={item.id}
            key={item.id}
          />
        );
      })}
    </SegmentsAndRoutes>
  );
};
