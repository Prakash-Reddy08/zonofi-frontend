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
  const [routeChannels, setRouteChannels] = useState<CustomerData['routes']>(
    []
  );
  const [removeChannelMember, removeResponse] = useDeleteGroupMembersMutation();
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
    const allRoutes = selectedCustomers.flatMap(
      (customer) => customer.routes || []
    );
    const allSegments = selectedCustomers.flatMap(
      (customer) => customer.customer_segment || []
    );

    // Step 2: Remove duplicates by ID
    const uniqueRoutes = Array.from(
      new Map(allRoutes.map((route) => [route.id, route])).values()
    );
    const uniqueSegments = Array.from(
      new Map(allSegments.map((segment) => [segment.id, segment])).values()
    );

    return { uniqueRoutes, uniqueSegments };
  }, [selectedCustomers]);
  useEffect(() => {
    const { uniqueRoutes, uniqueSegments } = getChannels();
    setRouteChannels(uniqueRoutes);
    setCustomerSegmentChannels(uniqueSegments);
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
