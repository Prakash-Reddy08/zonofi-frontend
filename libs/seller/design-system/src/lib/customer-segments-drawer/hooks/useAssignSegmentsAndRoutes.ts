import { useEffect, useMemo, useState } from 'react';
import {
  actionToastContent,
  AssignRouterCustomer,
  Channel,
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
  useLazyGetAllGroupsQuery,
  FolderItem,
  CustomerGroupListItem,
} from '@zonofi/seller-rtk-store';

interface UseAssignSegmentsAndRoutes {
  selectedCustomers: AssignRouterCustomer[];
  refreshCustomerScreen?: () => void;
  tab: number;
  onClose: () => void;
  onSave?: ({
    selectedRoutes,
    selectedSegments,
  }?: {
    selectedSegments: CustomerGroupListItem[];
    selectedRoutes: CustomerGroupListItem[];
  }) => void;
  inviteIdExt?: string;
  selectedRoutes?: string[];
  selectedSegments?: string[];
}
export const useAssignSegmentsAndRoutes = ({
  selectedCustomers,
  refreshCustomerScreen,
  tab,
  onClose,
  onSave,
  inviteIdExt,
  selectedRoutes = [],
  selectedSegments = [],
}: UseAssignSegmentsAndRoutes) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const user = useAppSelector(getUserData);
  const inviteId = inviteIdExt ? inviteIdExt : user?.inviteId;
  const [selectedTab, setSelectedTab] = useState<number>(tab ?? 0);
  const [routes, setRoutes] = useState<Folder>();
  const [routeFolders, setRoutesFolders] = useState<FolderItem[]>([]);
  const [routeGroups, setRouteGroups] = useState<CustomerGroupListItem[]>([]);
  const [segmentFolders, setSegmentFolders] = useState<FolderItem[]>([]);
  const [segmentGroups, setSegmentGroups] = useState<CustomerGroupListItem[]>(
    []
  );
  const [customerSegments, setCustomerSegments] = useState<Folder>();
  const [routesSearchText, setRoutesSearchText] = useState('');
  const [segmentsSearchText, setSegmentsSearchText] = useState('');
  const [routesAddText, setRoutesAddText] = useState('');
  const [segmentsAddText, setSegmentsAddText] = useState('');
  const [selectedRouteSegments, setSelectedRouteSegments] = useState<string[]>([
    ...selectedRoutes,
  ]);
  const [creatingNewChannel, setCreatingNewChannel] = useState(false);
  const [createChannel, createChannelResponse] = useCreateChannelMutation();
  const [selectedCustomerSegments, setSelectedCustomerSegments] = useState<
    string[]
  >([...selectedSegments]);
  const [isAssigningCustomers, setIsAssigningCustomers] = useState(false);
  const [getChannelsAPI, getChannelsAPIResponse] = useLazyGetChannelsQuery();
  const [getRoutesReq, getRoutesRes] = useLazyGetAllGroupsQuery();
  const [getSegmentsReq, getSegmentsRes] = useLazyGetAllGroupsQuery();
  const [addGroupMemberReq, addGroupMemberRes] = useAddGroupMemberMutation();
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
    folders: FolderItem[],
    searchString: string
  ): FolderItem[] | undefined => {
    const lowerSearch = searchString.toLowerCase();

    const filtered = folders
      .map((folder) => {
        // Match customer groups at this level
        const matchingCustomerGroups = folder.customerGroups.filter((cg) =>
          cg.name.toLowerCase().includes(lowerSearch)
        );

        // Recursively filter subfolders
        const filteredSubFolders = filterFolderByName(
          folder.subFolders,
          searchString
        );

        // Include this folder only if it has matching groups or matching subfolders
        if (
          matchingCustomerGroups.length > 0 ||
          (filteredSubFolders && filteredSubFolders.length > 0)
        ) {
          return {
            ...folder,
            customerGroups: matchingCustomerGroups,
            subFolders: filteredSubFolders || [],
          };
        }

        return null;
      })
      .filter(Boolean) as FolderItem[];

    return filtered.length > 0 ? filtered : undefined;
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

  const triggerOnSave = () => {
    if (onSave) {
      const findChannelById = (
        folder: FolderItem | undefined,
        channelId: string
      ): CustomerGroupListItem | null => {
        if (!folder) return null;

        const channel = folder.customerGroups?.find(
          (ch) => ch.id === channelId
        );
        if (channel) {
          return channel;
        }

        if (folder.subFolders) {
          for (const subFolder of folder.subFolders) {
            const found = findChannelById(subFolder, channelId);
            if (found) return found;
          }
        }

        return null;
      };

      function isNotNull<T>(value: T | null): value is T {
        return value !== null;
      }

      const customerSegmentRoutes = selectedCustomerSegments
        .map((id) => findChannelById(segmentFolders[0], id))
        .filter(isNotNull);

      const routeSegments = selectedRouteSegments
        .map((id) => findChannelById(routeFolders[0], id))
        .filter(isNotNull);

      onSave?.({
        selectedRoutes: routeSegments,
        selectedSegments: customerSegmentRoutes,
      });
    }
  };
  const addCustomersToChannels = async () => {
    triggerOnSave();
    const channelIds = [...selectedCustomerSegments, ...selectedRouteSegments];
    try {
      setIsAssigningCustomers(true);
      const selectedCustomerIds = selectedCustomers.map((c) => c.id);
      const actionToastContentData = actionToastContent({
        actionPerformed: 'assigned',
        entity: 'segments/routes',
      });
      addMembersAndCustomers(channelIds, selectedCustomerIds);
      console.log('add customers to channel called');
      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description: `Successfully assigned ${selectedRouteSegments.length} routes and ${selectedCustomerSegments.length} segments to ${selectedCustomerIds.length} customers.`,
          type: MultiToastType.SUCCESS,
        })
      );
      console.log('add customers after call to onSave?.()');
      onSave?.();
      refreshCustomerScreen?.();
    } catch (error) {
      console.log(error);
    } finally {
      setIsAssigningCustomers(false);
    }
    onClose();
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
      inviteId: inviteIdExt ? inviteIdExt : inviteId,
      workspaceId,
      sellerWorkspaceId: workspaceId,
    });

    getRoutesReq({
      sellerWorkspaceId: workspaceId,
      customerGroupTypes: ['ROUTE'],
    });
    getSegmentsReq({
      sellerWorkspaceId: workspaceId,
      customerGroupTypes: ['SEGMENT'],
    });
  }, []);

  useEffect(() => {
    if (getRoutesRes?.isSuccess && getRoutesRes?.data) {
      setRoutesFolders(getRoutesRes?.data?.[0]?.folders ?? []);
      setRouteGroups([]);
    }
  }, [getRoutesRes]);

  useEffect(() => {
    if (getSegmentsRes?.isSuccess && getSegmentsRes?.data) {
      setSegmentFolders(getSegmentsRes?.data?.[0]?.folders ?? []);
      setSegmentGroups([]);
    }
  }, [getSegmentsRes]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const routeFolderList = getRoutesRes?.data?.[0]?.folders ?? [];
      const segmentFolderList = getSegmentsRes?.data?.[0]?.folders ?? [];

      if (!searchText) {
        setRoutesFolders(routeFolderList);
        setSegmentFolders(segmentFolderList);
      }

      if (searchText) {
        if (routeFolders) {
          const filteredRoutes = filterFolderByName(
            routeFolderList,
            searchText
          );
          setRoutesFolders(filteredRoutes || []);
        }
        if (segmentFolders) {
          const filteredSegments = filterFolderByName(
            segmentFolderList,
            searchText
          );
          setSegmentFolders(filteredSegments || []);
        }
      }
    }, 300);
    return () => clearTimeout(timeout);
  }, [searchText, getSegmentsRes, getRoutesRes]);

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
