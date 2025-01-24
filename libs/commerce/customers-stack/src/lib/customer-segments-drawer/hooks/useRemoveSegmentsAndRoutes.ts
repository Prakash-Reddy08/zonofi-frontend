import {
  actionToastContent,
  AssignRouterCustomer,
  CustomerData,
  dispatch,
  getUserData,
  getWorkspaceId,
  MultiToastType,
  updateActionToastData,
  useAppSelector,
  useRemoveChannelMemberMutation,
} from '@zonofi/seller-rtk-store';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
interface UseRemoveSegmentsAndRoutesProps {
  selectedCustomers: AssignRouterCustomer[];
  refreshCustomerScreen?: () => void;
}
export const useRemoveSegmentsAndRoutes = ({
  selectedCustomers,
  refreshCustomerScreen,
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

  const tabs = useMemo(
    () => [
      {
        tabName: `Routes ${
          selectedRouteChannels.length > 0
            ? ' (' + selectedRouteChannels.length + ')'
            : ''
        }`,
      },
      {
        tabName: `Customer Segments${
          selectedCustomerSegmentChannels.length > 0
            ? ' ( ' + selectedCustomerSegmentChannels.length + ' )'
            : ''
        }`,
      },
    ],
    [selectedRouteChannels, selectedCustomerSegmentChannels]
  );
  const onSearch = (value: string) => {
    setSearchText(value);
    const { routeChannels, segmentChannels } = getChannels();
    if (!value) {
      setRouteChannels(routeChannels);
      setCustomerSegmentChannels(segmentChannels);
    } else {
      setRouteChannels(
        routeChannels.filter((c) => c.channelName.toLowerCase().includes(value))
      );
      setCustomerSegmentChannels((prev) =>
        segmentChannels.filter((c) =>
          c.channelName.toLowerCase().includes(value)
        )
      );
    }
  };

  const removeCustomersFromChannel = async () => {
    try {
      const selectedChannelIds = [
        ...selectedCustomerSegmentChannels,
        ...selectedRouteChannels,
      ];
      let description = '';
      if (
        selectedCustomerSegmentChannels.length > 0 &&
        selectedRouteChannels.length > 0
      ) {
        description = `Successfully assigned ${selectedCustomerSegmentChannels.length} segments and ${selectedRouteChannels.length} routes to ${selectedCustomers.length} customers.`;
      } else if (selectedCustomerSegmentChannels.length > 0) {
        description = `Successfully assigned ${selectedCustomerSegmentChannels.length} segments to ${selectedCustomers.length} customers.`;
      } else if (selectedRouteChannels.length > 0) {
        description = `Successfully assigned ${selectedRouteChannels.length} routes to ${selectedCustomers.length} customers.`;
      }
      setIsRemovingCustomers(true);
      const selectedCustomerIds = selectedCustomers.map((c) => c.id);
      await Promise.all(
        selectedChannelIds.map((id) => {
          return removeChannelMember({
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
      const actionToastContentData = actionToastContent({
        actionPerformed: 'removed',
        entity: 'segments',
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description,
          type: MultiToastType.SUCCESS,
        })
      );
      refreshCustomerScreen?.();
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
    let segmentChannels: CustomerData['customer_segment'] = [];
    selectedCustomers.forEach((c) => {
      routeChannels = routeChannels?.concat(c.routes || []);
      segmentChannels = segmentChannels?.concat(c.customer_segment || []);
    });
    routeChannels = routeChannels.filter(
      (channel, i) =>
        i === routeChannels?.findIndex((c) => c.channelId === channel.channelId)
    );
    segmentChannels = segmentChannels.filter(
      (channel, i) =>
        i ===
        segmentChannels?.findIndex((c) => c.channelId === channel.channelId)
    );

    return { routeChannels, segmentChannels };
  }, [selectedCustomers]);
  useEffect(() => {
    const { routeChannels, segmentChannels } = getChannels();
    setRouteChannels(routeChannels);
    setCustomerSegmentChannels(segmentChannels);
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
