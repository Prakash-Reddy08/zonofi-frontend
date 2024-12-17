import {
  Channel,
  CustomerData,
  Folder,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useLazyGetChannelsQuery,
  useRemoveChannelMemberMutation,
} from '@zonofi/seller-rtk-store';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
const tabs = [{ tabName: 'Routs' }, { tabName: 'Customer Segments' }];
interface UseRemoveSegmentsAndRoutsProps {
  selectedCustomers: CustomerData[];
}
export const useRemoveSegmentsAndRouts = ({
  selectedCustomers,
}: UseRemoveSegmentsAndRoutsProps) => {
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

  //   const filteredChannels = useMemo(() => {
  //     let selectedCustomerChannelIds: string[] = [];
  //     selectedCustomers.forEach((c) => {
  //       selectedCustomerChannelIds = selectedCustomerChannelIds.concat(
  //         c.customer_segment?.map((s) => s.channelId) || []
  //       );
  //       selectedCustomerChannelIds = selectedCustomerChannelIds.concat(
  //         c.routes?.map((s) => s.channelId) || []
  //       );
  //     });
  //     return selectedCustomerChannelIds;
  //   }, [selectedCustomers]);

  const removeCustomersFromChannel = async () => {
    try {
      const selectedChannelIds = [
        ...selectedCustomerSegmentChannels,
        ...selectedRouteChannels,
      ];
      setIsRemovingCustomers(true);
      await Promise.all(
        selectedChannelIds.map((id) => {
          removeChannelMember({
            channelId: id,
            workspaceId,
            inviteId,
            customerIds: selectedCustomers.map((c) => c.id),
            memberIds: [],
            sellerWorkspaceId: workspaceId,
            userId,
          });
        })
      );
    } catch (error) {
      console.log(error);
    } finally {
      setIsRemovingCustomers(false);
    }
  };
  const toggleSelectedSegments = (
    type: 'routs' | 'segments',
    id: string,
    select: boolean
  ) => {
    const setter =
      type === 'routs'
        ? setSelectedRouteChannels
        : setSelectedCustomerSegmentChannels;
    if (select) {
      setter((prev) => [...prev, id]);
    } else {
      setter((prev) => prev.filter((i) => i !== id));
    }
  };
  //   const getAllChannels = (folder: Folder): Channel[] => {
  //     let channels: Channel[] = [];

  //     if (folder.channels) {
  //       channels = [
  //         ...channels,
  //         ...folder.channels.filter((c) => filteredChannels.includes(c.id)),
  //       ];
  //     }

  //     if (folder.subFolders) {
  //       folder.subFolders.forEach((subFolder) => {
  //         channels = [...channels, ...getAllChannels(subFolder)];
  //       });
  //     }

  //     return channels;
  //   };

  //   useEffect(() => {
  //     getChannelsAPI({
  //       inviteId,
  //       workspaceId,
  //       sellerWorkspaceId: workspaceId,
  //     });
  //   }, []);

  //   useEffect(() => {
  //     if (getChannelsAPIResponse.isSuccess && getChannelsAPIResponse.data) {
  //       const routesFolder = getChannelsAPIResponse.data.folders.find(
  //         (f) => f.name === 'routes'
  //       );
  //       const customerSegmentFolder = getChannelsAPIResponse.data.folders.find(
  //         (f) => f.name === 'customer_segment'
  //       );
  //       if (routesFolder) {
  //         setRouteChannels(getAllChannels(routesFolder));
  //       }
  //       if (customerSegmentFolder) {
  //         setCustomerSegmentChannels(getAllChannels(customerSegmentFolder));
  //       }
  //     }
  //   }, [getChannelsAPIResponse]);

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
