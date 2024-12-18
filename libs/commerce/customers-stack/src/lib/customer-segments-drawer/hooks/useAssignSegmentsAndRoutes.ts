import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  actionToastContent,
  CustomerData,
  dispatch,
  Folder,
  getUserData,
  getWorkspaceId,
  MultiToastType,
  updateActionToastData,
  useAddChannelMemberMutation,
  useAppSelector,
  useCreateChannelMutation,
  useLazyGetChannelsQuery,
} from '@zonofi/seller-rtk-store';

interface UseAssignSegmentsAndRoutes {
  selectedCustomers: CustomerData[];
  refreshCustomerScreen?: () => void;
}
export const useAssignSegmentsAndRoutes = ({
  selectedCustomers,
  refreshCustomerScreen,
}: UseAssignSegmentsAndRoutes) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const user = useAppSelector(getUserData);
  const userId = user?.id;
  const inviteId = user?.inviteId;
  const [selectedTab, setSelectedTab] = useState<number>(0);
  const [routes, setRoutes] = useState<Folder>();
  const [customerSegments, setCustomerSegments] = useState<Folder>();
  const [searchText, setSearchText] = useState('');
  const [selectedRouteSegments, setSelectedRouteSegments] = useState<string[]>(
    []
  );
  const [createChannel, createChannelResponse] = useCreateChannelMutation();
  const [selectedCustomerSegments, setSelectedCustomerSegments] = useState<
    string[]
  >([]);
  const [isAssigningCustomers, setIsAssigningCustomers] = useState(false);
  const [getChannelsAPI, getChannelsAPIResponse] = useLazyGetChannelsQuery();
  const [addChannelMembers, addChannelMembersResponse] =
    useAddChannelMemberMutation();
  const clearAllSelected = () => {
    setSelectedCustomerSegments([]);
    setSelectedRouteSegments([]);
  };
  const tabs = useMemo(
    () => [
      {
        tabName: `Routes${
          selectedRouteSegments.length > 0
            ? ' (' + selectedRouteSegments.length + ')'
            : ''
        }`,
      },
      {
        tabName: `Customer Segments${
          selectedCustomerSegments.length > 0
            ? ' (' + selectedCustomerSegments.length + ')'
            : ''
        }`,
      },
    ],
    [selectedCustomerSegments, selectedRouteSegments]
  );

  const createNewChannel = (value: string) => {
    const folderId = selectedTab === 0 ? routes?.id : customerSegments?.id;
    if (!folderId) return;
    createChannel({
      workspaceId,
      inviteId: inviteId || '',
      channelName: value,
      emojiId: '',
      folderId: folderId,
      sellerWorkspaceId: workspaceId,
    });
  };
  const filterFolderByName = (
    folder: Folder,
    searchString: string
  ): Folder | undefined => {
    const filteredChannels =
      folder.channels?.filter((channel) =>
        channel.channelName.toLowerCase().includes(searchString.toLowerCase())
      ) || [];

    const filteredSubFolders =
      folder.subFolders
        ?.map((subFolder) => filterFolderByName(subFolder, searchString))
        .filter((subFolder): subFolder is Folder => subFolder !== undefined) ||
      [];

    if (
      folder.name.toLowerCase().includes(searchString.toLowerCase()) ||
      filteredChannels.length > 0 ||
      filteredSubFolders.length > 0
    ) {
      return {
        ...folder,
        channels: filteredChannels,
        subFolders: filteredSubFolders,
      };
    }

    return undefined;
  };
  const onSearch = (value: string) => {
    setSearchText(value);
  };
  const addCustomersToChannels = async () => {
    const channelIds = [...selectedCustomerSegments, ...selectedRouteSegments];
    try {
      setIsAssigningCustomers(true);
      const selectedCustomerIds = selectedCustomers.map((c) => c.id);
      await Promise.all(
        channelIds.map((id) => {
          return addChannelMembers({
            channelId: id,
            workspaceId,
            inviteId,
            customerIds: selectedCustomerIds,
            sellerWorkspaceId: workspaceId,
            members: [],
            userId,
          });
        })
      );
      const actionToastContentData = actionToastContent({
        actionPerformed: 'assigned',
        entity: 'segments',
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description: `Successfully assigned ${channelIds.length} new segments to ${selectedCustomerIds.length} customers.`,
          type: MultiToastType.SUCCESS,
        })
      );
      refreshCustomerScreen?.();
    } catch (error) {
      console.log(error);
    } finally {
      setIsAssigningCustomers(false);
    }
  };
  const toggleSelectedSegments = (
    type: 'routes' | 'segments',
    id: string,
    select: boolean
  ) => {
    const setter =
      type === 'routes'
        ? setSelectedRouteSegments
        : setSelectedCustomerSegments;
    if (select) {
      setter((prev) => [...prev, id]);
    } else {
      setter((prev) => prev.filter((i) => i !== id));
    }
  };
  useEffect(() => {
    getChannelsAPI({
      inviteId,
      workspaceId,
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  useEffect(() => {
    if (getChannelsAPIResponse.isSuccess && getChannelsAPIResponse.data) {
      const routesFolder = getChannelsAPIResponse.data.folders.find(
        (f) => f.name === 'routes'
      );
      const customerSegmentFolder = getChannelsAPIResponse.data.folders.find(
        (f) => f.name === 'customer_segment'
      );
      if (routesFolder) {
        setRoutes(routesFolder);
      }
      if (customerSegmentFolder) {
        setCustomerSegments(customerSegmentFolder);
      }
    }
  }, [getChannelsAPIResponse]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const routesFolder = getChannelsAPIResponse.data?.folders.find(
        (f) => f.name === 'routes'
      );
      const customerSegmentFolder = getChannelsAPIResponse.data?.folders.find(
        (f) => f.name === 'customer_segment'
      );
      if (!searchText) {
        if (routesFolder) {
          setRoutes(routesFolder);
        }
        if (customerSegmentFolder) {
          setCustomerSegments(customerSegmentFolder);
        }
      } else {
        if (routesFolder) {
          const filteredRoutes = filterFolderByName(routesFolder, searchText);
          setRoutes(filteredRoutes);
        }
        if (customerSegmentFolder) {
          const filteredSegments = filterFolderByName(
            customerSegmentFolder,
            searchText
          );
          setCustomerSegments(filteredSegments);
        }
      }
    }, 300);
    return () => clearTimeout(timeout);
  }, [searchText]);

  useEffect(() => {
    if (createChannelResponse.isSuccess) {
      getChannelsAPI({
        inviteId,
        workspaceId,
        sellerWorkspaceId: workspaceId,
      });
    }
  }, [createChannelResponse]);
  return {
    clearAllSelected,
    routes,
    customerSegments,
    selectedTab,
    setSelectedTab,
    tabs,
    onSearch,
    searchText,
    selectedRouteSegments,
    setSelectedRouteSegments,
    selectedCustomerSegments,
    setSelectedCustomerSegments,
    toggleSelectedSegments,
    addCustomersToChannels,
    isAssigningCustomers,
    createNewChannel,
    createChannelResponse,
  };
};
