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
  useDeleteGroupMembersMutation,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useMemo, useState } from 'react';
interface UseRemoveSegmentsAndRoutesProps {
  selectedCustomers: AssignRouterCustomer[];
  refreshCustomerScreen?: () => void;
  inviteIdExt?: string;
  onSave?: () => void;
  tab?: number;
}
export const useRemoveSegmentsAndRoutes = ({
  selectedCustomers,
  refreshCustomerScreen,
  inviteIdExt = '',
  onSave = () => {},
  tab = 0,
}: UseRemoveSegmentsAndRoutesProps) => {
  const user = useAppSelector(getUserData);
  const userId = user.id;
  const inviteId = user.inviteId;
  const workspaceId = useAppSelector(getWorkspaceId);
  const [selectedTab, setSelectedTab] = useState<number>(tab);

  const [removeChannelMember, removeResponse] = useDeleteGroupMembersMutation();
  const [isRemovingCustomers, setIsRemovingCustomers] = useState(false);
  const [routeChannels, setRouteChannels] = useState<CustomerData['routes']>(
    []
  );
  const [customerSegmentChannels, setCustomerSegmentChannels] = useState<
    CustomerData['customer_segment']
  >([]);

  const [customerLifecycleChannels, setCustomerLifecycleChannels] = useState<
    CustomerData['customerGroups']
  >([]);

  const [selectedRouteChannels, setSelectedRouteChannels] = useState<string[]>(
    []
  );
  const [selectedCustomerSegmentChannels, setSelectedCustomerSegmentChannels] =
    useState<string[]>([]);
  const [
    selectedCustomerLifecycleChannels,
    setSelectedCustomerLifecycleChannels,
  ] = useState<string[]>([]);

  const [searchText, setSearchText] = useState('');
  const clearAllSelected = () => {
    setCustomerSegmentChannels([]);
    setSelectedRouteChannels([]);
    setCustomerLifecycleChannels([]);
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
      {
        tabName: `Customer Lifecycle${
          selectedCustomerLifecycleChannels.length > 0
            ? ' ( ' + selectedCustomerLifecycleChannels.length + ' )'
            : ''
        }`,
      },
    ],
    [
      selectedRouteChannels,
      selectedCustomerSegmentChannels,
      selectedCustomerLifecycleChannels,
    ]
  );
  const onSearch = (value: string) => {
    setSearchText(value);
    const { uniqueRoutes, uniqueSegments } = getChannels();
    if (!value) {
      setRouteChannels(uniqueRoutes);
      setCustomerSegmentChannels(uniqueSegments);
    } else {
      setRouteChannels(
        uniqueRoutes.filter((c) => c.name.toLowerCase().includes(value))
      );
      setCustomerSegmentChannels((prev) =>
        uniqueSegments.filter((c) => c.name.toLowerCase().includes(value))
      );
    }
  };

  const removeCustomersFromChannel = async () => {
    try {
      const selectedChannelIds = [
        ...selectedCustomerSegmentChannels,
        ...selectedCustomerLifecycleChannels,
        ...selectedRouteChannels,
      ];
      setIsRemovingCustomers(true);
      const selectedCustomerIds = selectedCustomers.map((c) => c.id);
      await Promise.all(
        selectedChannelIds.map((id) => {
          return removeChannelMember({
            groupId: id,
            sellerWorkspaceId: workspaceId,
            body: {
              customerIds: selectedCustomerIds,
            },
          });
        })
      );
      const actionToastContentData = actionToastContent({
        actionPerformed: 'removed',
        entity: 'segments/routes',
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description: `Successfully removed ${selectedChannelIds.length} new segments to ${selectedCustomerIds.length} customers.`,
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
    type: 'routes' | 'segments' | 'lifecycle',
    id: string,
    select: boolean
  ) => {
    const setter =
      type === 'routes'
        ? setSelectedRouteChannels
        : type === 'lifecycle'
          ? setSelectedCustomerLifecycleChannels
          : setSelectedCustomerSegmentChannels;
    if (select) {
      setter((prev) => [...prev, id]);
      ``;
    } else {
      setter((prev) => prev.filter((i) => i !== id));
    }
  };

  const getChannels = useCallback(() => {
    const allRoutes = selectedCustomers.flatMap(
      (customer) => customer.routes || []
    );
    const allSegments = selectedCustomers.flatMap(
      (customer) => customer.customer_segment || []
    );

    const allGroups = selectedCustomers.flatMap(
      (customer) => customer.customerGroups || []
    );

    // Step 2: Remove duplicates by ID
    const uniqueRoutes = Array.from(
      new Map(allRoutes.map((route) => [route.id, route])).values()
    );
    const uniqueSegments = Array.from(
      new Map(allSegments.map((segment) => [segment.id, segment])).values()
    );

    const uniqueLifecycles = Array.from(
      new Map(allGroups.map((group) => [group.id, group])).values()
    );

    return { uniqueRoutes, uniqueSegments, uniqueLifecycles };
  }, [selectedCustomers]);

  useEffect(() => {
    const { uniqueRoutes, uniqueSegments, uniqueLifecycles } = getChannels();
    setRouteChannels(uniqueRoutes);
    setCustomerSegmentChannels(uniqueSegments);
    setCustomerLifecycleChannels(uniqueLifecycles);
  }, []);

  return {
    clearAllSelected,
    routeChannels,
    customerSegmentChannels,
    customerLifecycleChannels,
    selectedTab,
    setSelectedTab,
    tabs,
    onSearch,
    searchText,
    selectedCustomerSegmentChannels,
    selectedRouteChannels,
    selectedCustomerLifecycleChannels,
    toggleSelectedSegments,
    removeCustomersFromChannel,
    isRemovingCustomers,
  };
};
