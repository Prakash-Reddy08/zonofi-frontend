import {
  CustomerData,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useRemoveChannelMemberMutation,
} from '@zonofi/seller-rtk-store';
import React, { useCallback, useEffect, useState } from 'react';
const tabs = [{ tabName: 'Routes' }, { tabName: 'Customer Segments' }];
interface UseRemoveSegmentsAndRoutesProps {
  selectedCustomers: CustomerData[];
  getCustomerList?: any;
}
export const useRemoveSegmentsAndRoutes = ({
  selectedCustomers,
  getCustomerList,
}: UseRemoveSegmentsAndRoutesProps) => {
  const user = useAppSelector(getUserData);
  const userId = user.id;
  const inviteId = user.inviteId;
  const workspaceId = useAppSelector(getWorkspaceId);
  const [selectedTab, setSelectedTab] = useState<number>(0);
  const [routeChannels, setRouteChannels] = useState<CustomerData['routes']>(
    []
  );
  const [removeChannelMember, removeResponse] =
    useRemoveChannelMemberMutation();
  const [isRemovingCustomers, setIsRemovingCustomers] = useState(false);

  const [customerSegmentChannels, setCustomerSegmentChannels] = useState<
    CustomerData['customer_segment']
  >([]);
  const [selectedRouteChannels, setSelectedRouteChannels] = useState<string[]>(
    []
  );
  const [selectedCustomerSegmentChannels, setSelectedCustomerSegmentChannels] =
    useState<string[]>([]);
  const [searchText, setSearchText] = useState('');
  const clearAllSelected = () => {
    setCustomerSegmentChannels([]);
    setSelectedRouteChannels([]);
  };

  const onSearch = (value: string) => {
    setSearchText(value);
    if (!value) {
      getChannels();
    } else {
      setRouteChannels((prev) =>
        (prev ?? []).filter((c) => c.channelName.toLowerCase().includes(value))
      );
      setCustomerSegmentChannels((prev) =>
        (prev ?? []).filter((c) => c.channelName.toLowerCase().includes(value))
      );
    }
  };

  const removeCustomersFromChannel = async () => {
    try {
      const selectedChannelIds = [
        ...selectedCustomerSegmentChannels,
        ...selectedRouteChannels,
      ];
      setIsRemovingCustomers(true);
      const selectedCustomerIds = selectedCustomers.map((c) => c.id);
      await Promise.all(
        selectedChannelIds.map((id) => {
          removeChannelMember({
            channelId: id,
            workspaceId,
            inviteId,
            customerIds: selectedCustomerIds,
            memberIds: [],
            sellerWorkspaceId: workspaceId,
            userId,
          });
        })
      );
      getCustomerList?.();
    } catch (error) {
      console.log(error);
    } finally {
      setIsRemovingCustomers(false);
    }
  };
  const toggleSelectedSegments = (
    type: 'routes' | 'segments',
    id: string,
    select: boolean
  ) => {
    const setter =
      type === 'routes'
        ? setSelectedRouteChannels
        : setSelectedCustomerSegmentChannels;
    if (select) {
      setter((prev) => [...prev, id]);
    } else {
      setter((prev) => prev.filter((i) => i !== id));
    }
  };

  const getChannels = useCallback(() => {
    let routeChannels: CustomerData['routes'] = [];
    let segmentChannel: CustomerData['customer_segment'] = [];
    selectedCustomers.forEach((c) => {
      routeChannels = routeChannels?.concat(c.routes || []);
      segmentChannel = segmentChannel?.concat(c.customer_segment || []);
    });
    routeChannels = routeChannels.filter(
      (channel, i) =>
        i === routeChannels?.findIndex((c) => c.channelId === channel.channelId)
    );
    segmentChannel = segmentChannel.filter(
      (channel, i) =>
        i ===
        segmentChannel?.findIndex((c) => c.channelId === channel.channelId)
    );

    setRouteChannels(routeChannels);
    setCustomerSegmentChannels(segmentChannel);
  }, [selectedCustomers]);
  useEffect(() => {
    getChannels();
  }, []);
  return {
    clearAllSelected,
    routeChannels,
    customerSegmentChannels,
    selectedTab,
    setSelectedTab,
    tabs,
    onSearch,
    searchText,
    selectedCustomerSegmentChannels,
    selectedRouteChannels,
    toggleSelectedSegments,
    removeCustomersFromChannel,
    isRemovingCustomers,
  };
};
