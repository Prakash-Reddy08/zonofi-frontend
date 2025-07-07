import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  actionToastContent,
  AssignRouterCustomer,
  CustomerData,
  CustomerGroupTypeEnum,
  dispatch,
  Folder,
  getUserData,
  getWorkspaceId,
  MultiToastType,
  RootCustomerGroups,
  SubFolders,
  updateActionToastData,
  useAddChannelMemberMutation,
  useAddGroupMemberMutation,
  useAppSelector,
  useCreateChannelMutation,
  useLazyGetChannelsQuery,
  useLazyGetRoutesSegmentsQuery,
} from '@zonofi/seller-rtk-store';

interface UseAssignSegmentsAndRoutes {
  selectedCustomers: AssignRouterCustomer[];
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
  const [routeFolders, setRoutesFolders] = useState<SubFolders[]>([]);
  const [routeGroups, setRouteGroups] = useState<RootCustomerGroups[]>([]);
  const [segmentFolders, setSegmentFolders] = useState<SubFolders[]>([]);
  const [segmentGroups, setSegmentGroups] = useState<RootCustomerGroups[]>([]);
  const [customerSegments, setCustomerSegments] = useState<Folder>();
  const [routesSearchText, setRoutesSearchText] = useState('');
  const [segmentsSearchText, setSegmentsSearchText] = useState('');
  const [routesAddText, setRoutesAddText] = useState('');
  const [segmentsAddText, setSegmentsAddText] = useState('');
  const [selectedRouteSegments, setSelectedRouteSegments] = useState<string[]>(
    []
  );
  const [creatingNewChannel, setCreatingNewChannel] = useState(false);
  const [createChannel, createChannelResponse] = useCreateChannelMutation();
  const [selectedCustomerSegments, setSelectedCustomerSegments] = useState<
    string[]
  >([]);
  const [isAssigningCustomers, setIsAssigningCustomers] = useState(false);
  const [getChannelsAPI, getChannelsAPIResponse] = useLazyGetChannelsQuery();
  const [getRoutesReq, getRoutesRes] = useLazyGetRoutesSegmentsQuery();
  const [getSegmentsReq, getSegmentsRes] = useLazyGetRoutesSegmentsQuery();
  const [addGroupMemberReq, addGroupMemberRes] = useAddGroupMemberMutation();
  const [addChannelMembers, addChannelMembersResponse] =
    useAddChannelMemberMutation();
  const clearAllSelected = () => {
    setSelectedCustomerSegments([]);
    setSelectedRouteSegments([]);
  };

  const searchText = selectedTab === 0 ? routesSearchText : segmentsSearchText;
  const setSearchText =
    selectedTab === 0 ? setRoutesSearchText : setSegmentsSearchText;
  const addText = selectedTab === 0 ? routesAddText : segmentsAddText;
  const setAddText = selectedTab === 0 ? setRoutesAddText : setSegmentsAddText;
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

  const createNewChannel = async (value: string) => {
    if (!value) return;
    const folderId = selectedTab === 0 ? routes?.id : customerSegments?.id;
    if (!folderId) return;
    setCreatingNewChannel(true);
    const newChannel = await createChannel({
      workspaceId,
      inviteId: inviteId || '',
      channelName: value,
      emojiId: '',
      folderId: folderId,
      sellerWorkspaceId: workspaceId,
    });
    await getChannelsAPI({
      inviteId,
      workspaceId,
      sellerWorkspaceId: workspaceId,
    });
    if ('data' in newChannel) {
      const { id, channelName } = newChannel.data;
      const actionToastContentData = actionToastContent({
        actionPerformed: 'created',
        entity: 'channel',
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description: `"${channelName}" has been successfully created`,
          type: MultiToastType.SUCCESS,
        })
      );
      if (selectedTab === 0) {
        setSelectedRouteSegments([...selectedRouteSegments, id]);
      } else {
        setSelectedCustomerSegments([...selectedCustomerSegments, id]);
      }
      setAddText('');
      setCreatingNewChannel(false);
    }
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

  const addMembersAndCustomers = async (
    channelIds: string[],
    customerIds: string[]
  ) => {
    await Promise.all(
      channelIds.map((item) =>
        addGroupMemberReq({
          sellerWorkspaceId: workspaceId,
          groupId: item,
          body: {
            customerIds: customerIds,
          },
        })
      )
    );
  };

  const addMembersAndCustomersToChannel = async (
    channelIds: string[],
    customerIds: string[]
  ) => {
    await Promise.all(
      channelIds.map((id) => {
        return addChannelMembers({
          channelId: id,
          workspaceId,
          inviteId,
          customerIds,
          sellerWorkspaceId: workspaceId,
          members: [],
          userId,
        });
      })
    );
  };
  const addCustomersToChannels = async () => {
    const channelIds = [...selectedCustomerSegments, ...selectedRouteSegments];
    let description = '';
    if (
      selectedCustomerSegments.length > 0 &&
      selectedRouteSegments.length > 0
    ) {
      description = `Successfully assigned ${selectedCustomerSegments.length} segments and ${selectedRouteSegments.length} routes to ${selectedCustomers.length} customers.`;
    } else if (selectedCustomerSegments.length > 0) {
      description = `Successfully assigned ${selectedCustomerSegments.length} segments to ${selectedCustomers.length} customers.`;
    } else if (selectedRouteSegments.length > 0) {
      description = `Successfully assigned ${selectedRouteSegments.length} routes to ${selectedCustomers.length} customers.`;
    }
    try {
      setIsAssigningCustomers(true);
      const selectedCustomerIds = selectedCustomers.map((c) => c.id);
      await addMembersAndCustomers(channelIds, selectedCustomerIds);
      const actionToastContentData = actionToastContent({
        actionPerformed: 'assigned',
        entity: 'segments/routes',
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
    getRoutesReq({
      params: {
        sellerWorkspaceId: workspaceId,
        customerGroupType: CustomerGroupTypeEnum.ROUTE,
      },
    });
    getSegmentsReq({
      params: {
        sellerWorkspaceId: workspaceId,
        customerGroupType: CustomerGroupTypeEnum.SEGMENT,
      },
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
    if (getRoutesRes?.isSuccess && getRoutesRes?.data) {
      setRoutesFolders(getRoutesRes?.data?.folders ?? []);
      setRouteGroups(getRoutesRes.data?.rootCustomerGroups ?? []);
    }
  }, [getRoutesRes]);

  useEffect(() => {
    if (getSegmentsRes?.isSuccess && getSegmentsRes?.data) {
      setSegmentFolders(getSegmentsRes?.data?.folders ?? []);
      setSegmentGroups(getSegmentsRes?.data?.rootCustomerGroups ?? []);
    }
  }, [getSegmentsRes]);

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

  return {
    clearAllSelected,
    routes,
    customerSegments,
    selectedTab,
    setSelectedTab,
    tabs,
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
    setSearchText,
    addText,
    setAddText,
    creatingNewChannel,
    routeFolders,
    routeGroups,
    segmentFolders,
    segmentGroups,
  };
};
