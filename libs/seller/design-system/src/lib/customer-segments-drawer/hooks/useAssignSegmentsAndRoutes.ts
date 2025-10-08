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
    selectedLifecycles,
  }?: {
    selectedSegments: CustomerGroupListItem[];
    selectedRoutes: CustomerGroupListItem[];
    selectedLifecycles: CustomerGroupListItem[];
  }) => void;
  inviteIdExt?: string;
  selectedRoutes?: string[];
  selectedSegments?: string[];
  selectedLifecycles?: string[];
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
  selectedLifecycles = [],
}: UseAssignSegmentsAndRoutes) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const user = useAppSelector(getUserData);
  const inviteId = inviteIdExt ? inviteIdExt : user?.inviteId;
  const [selectedTab, setSelectedTab] = useState<number>(tab ?? 0);
  const [routes, setRoutes] = useState<Folder>();
  const [routeGroups, setRouteGroups] = useState<CustomerGroupListItem[]>([]);
  const [segmentGroups, setSegmentGroups] = useState<CustomerGroupListItem[]>(
    []
  );
  const [routeFolders, setRoutesFolders] = useState<FolderItem[]>([]);
  const [segmentFolders, setSegmentFolders] = useState<FolderItem[]>([]);
  const [lifecycleFolders, setLifecycleFolders] = useState<FolderItem[]>([]);

  const [customerSegments, setCustomerSegments] = useState<Folder>();
  const [routesSearchText, setRoutesSearchText] = useState('');
  const [segmentsSearchText, setSegmentsSearchText] = useState('');
  const [routesAddText, setRoutesAddText] = useState('');
  const [segmentsAddText, setSegmentsAddText] = useState('');
  const [selectedCustomerRoutes, setSelectedCustomerRoutes] = useState<
    string[]
  >([...selectedRoutes]);

  const [selectedCustomerSegments, setSelectedCustomerSegments] = useState<
    string[]
  >([...selectedSegments]);

  const [selectedCustomerLifecycles, setSelectedCustomerLifecycles] = useState<
    string[]
  >([...selectedLifecycles]);

  const [creatingNewChannel, setCreatingNewChannel] = useState(false);
  const [createChannel, createChannelResponse] = useCreateChannelMutation();

  const [isAssigningCustomers, setIsAssigningCustomers] = useState(false);
  const [getChannelsAPI, getChannelsAPIResponse] = useLazyGetChannelsQuery();
  const [getGroupsReq, getGroupsRes] = useLazyGetAllGroupsQuery();
  const [addGroupMemberReq, addGroupMemberRes] = useAddGroupMemberMutation();
  const clearAllSelected = () => {
    setSelectedCustomerSegments([]);
    setSelectedCustomerLifecycles([]);
    setSelectedCustomerRoutes([]);
  };

  const deepFilterAutomaticGroups = (
    folders: FolderItem[] = []
  ): FolderItem[] => {
    return folders.map((folder) => ({
      ...folder,
      customerGroups: (folder.customerGroups ?? []).filter(
        (g) => !g.isAutomatic
      ),
      subFolders: deepFilterAutomaticGroups(folder.subFolders ?? []),
    }));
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
          selectedCustomerRoutes.length > 0
            ? ' (' + selectedCustomerRoutes.length + ')'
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
      {
        tabName: `Customer lifeCycle${
          selectedCustomerLifecycles.length > 0
            ? ' (' + selectedCustomerLifecycles.length + ')'
            : ''
        }`,
      },
    ],
    [
      selectedCustomerSegments,
      selectedCustomerRoutes,
      selectedCustomerLifecycles,
    ]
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
        setSelectedCustomerRoutes([...selectedCustomerRoutes, id]);
      } else if (selectedTab === 1) {
        setSelectedCustomerSegments([...selectedCustomerSegments, id]);
      } else {
        setSelectedCustomerLifecycles([...selectedCustomerLifecycles, id]);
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

      const customerSegments = selectedCustomerSegments
        .map((id) => findChannelById(segmentFolders[0], id))
        .filter(isNotNull);

      const customerRoutes = selectedCustomerRoutes
        .map((id) => findChannelById(routeFolders[0], id))
        .filter(isNotNull);

      const customerLifecycles = selectedCustomerLifecycles
        .map((id) => findChannelById(lifecycleFolders[0], id))
        .filter(isNotNull);

      onSave?.({
        selectedRoutes: customerRoutes,
        selectedSegments: customerSegments,
        selectedLifecycles: customerLifecycles,
      });
    }
  };
  const addCustomersToChannels = async () => {
    triggerOnSave();
    const channelIds = [
      ...selectedCustomerSegments,
      ...selectedCustomerRoutes,
      ...selectedCustomerLifecycles,
    ];
    try {
      setIsAssigningCustomers(true);
      const selectedCustomerIds = selectedCustomers.map((c) => c.id);
      const actionToastContentData = actionToastContent({
        actionPerformed: 'assigned',
        entity: 'segments/routes',
      });
      addMembersAndCustomers(channelIds, selectedCustomerIds)?.then((res) => {
        console.log('all customers added to channels successfully !!');
        dispatch(
          updateActionToastData({
            visibility: true,
            title: actionToastContentData.title,
            description: `Successfully assigned ${selectedCustomerRoutes.length} routes, ${selectedCustomerSegments.length} segments & ${selectedCustomerLifecycles?.length} groups to ${selectedCustomerIds.length} customers.`,
            type: MultiToastType.SUCCESS,
          })
        );
        refreshCustomerScreen?.();
      });
    } catch (error) {
      console.log(error);
    } finally {
      setIsAssigningCustomers(false);
    }
    onClose();
  };
  const toggleSelectedSegments = (
    type: 'routes' | 'segments' | 'lifecycle',
    id: string,
    select: boolean
  ) => {
    const setter =
      type === 'routes'
        ? setSelectedCustomerRoutes
        : type === 'lifecycle'
          ? setSelectedCustomerLifecycles
          : setSelectedCustomerSegments;
    if (select) {
      setter((prev) => (type === 'lifecycle' ? [id] : [...prev, id]));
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

    getGroupsReq({
      sellerWorkspaceId: workspaceId,
      customerGroupTypes: ['ROUTE', 'SEGMENT', 'CUSTOMER_LIFE_CYCLE'],
    });
  }, []);

  useEffect(() => {
    if (getGroupsRes?.isSuccess && getGroupsRes?.data) {
      const segmentFolders =
        getGroupsRes?.data?.find((x) => x?.groupType === 'SEGMENT')?.folders ??
        [];
      const routeFolders =
        getGroupsRes?.data?.find((x) => x?.groupType === 'ROUTE')?.folders ??
        [];
      const rawLifecycleFolders: FolderItem[] =
        getGroupsRes?.data?.find(
          (x: any) => x?.groupType === 'CUSTOMER_LIFE_CYCLE'
        )?.folders ?? [];

      const lifecycleFolders = deepFilterAutomaticGroups(rawLifecycleFolders);
      setSegmentFolders(segmentFolders);
      setRoutesFolders(routeFolders);
      setLifecycleFolders(lifecycleFolders);
    }
  }, [getGroupsRes]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const segmentFoldersList =
        getGroupsRes?.data?.find((x) => x?.groupType === 'SEGMENT')?.folders ??
        [];
      const routeFoldersList =
        getGroupsRes?.data?.find((x) => x?.groupType === 'ROUTE')?.folders ??
        [];
      const rawLifecycleFolders: FolderItem[] =
        getGroupsRes?.data?.find(
          (x: any) => x?.groupType === 'CUSTOMER_LIFE_CYCLE'
        )?.folders ?? [];

      const lifecycleFoldersList =
        deepFilterAutomaticGroups(rawLifecycleFolders);

      if (!searchText) {
        setRoutesFolders(routeFoldersList);
        setSegmentFolders(segmentFoldersList);
        setLifecycleFolders(lifecycleFoldersList);
      }

      if (searchText) {
        if (routeFolders) {
          const filteredRoutes = filterFolderByName(
            routeFoldersList,
            searchText
          );
          setRoutesFolders(filteredRoutes || []);
        }
        if (segmentFolders) {
          const filteredSegments = filterFolderByName(
            segmentFoldersList,
            searchText
          );
          setSegmentFolders(filteredSegments || []);
        }

        if (lifecycleFolders) {
          const filteredLifeCycle = filterFolderByName(
            lifecycleFoldersList,
            searchText
          );
          setSegmentFolders(filteredLifeCycle || []);
        }
      }
    }, 300);
    return () => clearTimeout(timeout);
  }, [searchText, getGroupsRes]);

  return {
    clearAllSelected,
    routes,
    customerSegments,
    selectedTab,
    setSelectedTab,
    tabs,
    searchText,
    selectedCustomerRoutes,
    setSelectedCustomerRoutes,
    selectedCustomerSegments,
    selectedCustomerLifecycles,
    setSelectedCustomerLifecycles,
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
    lifecycleFolders,
  };
};
