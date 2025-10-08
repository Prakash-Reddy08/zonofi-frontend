import {
  getWorkspaceId,
  useAppSelector,
  useGetCustomerFunnelGroupsMutation,
  useUpdateCustomerFunnelGroupMutation,
  CustomerGroupType,
  CustomerFunnelGroups,
  CustomerFunnelResponse,
  useMoveGroupMembersMutation,
  useLazyGetConversationsQuery,
  ConversationPagination,
  useLazyGetAllMetricsQuery,
  useGetFunnelGroupMembersMutation,
  FunnelCustomerGroupMembers,
  FunnelGroupMemberConversationPagination,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState, useCallback, useRef, useMemo } from 'react';
import { DropResult } from '@hello-pangea/dnd';
import { triggerToastMessage } from '../utils/toast-utils';

interface UseGrowDashboardViewProps {
  funnelId: string;
  funnelsData?: CustomerFunnelResponse['data']['funnels'];
}

interface GroupMembersData {
  [groupId: string]: FunnelCustomerGroupMembers[];
}

interface GroupStateMetadata {
  [groupId: string]: {
    isLoading: boolean;
    pageNo: number;
    pageSize: number;
    totalCount?: number;
    startRecord?: number;
    endRecord?: number;
    totalPages?: number;
    isFetchingNew?: boolean;
    isUpdating?: boolean;
  };
}
export interface CreateGroupDrawerState {
  open: boolean;
  type: CustomerGroupType;
  groupId: string;
  isEdit: boolean;
}
export interface RemainingFunnelGroups {
  funnelName: string;
  funnelId: string;
  type: string;
  groups: CustomerFunnelGroups[];
}
export interface GroupCustomerMetadata {
  [groupId: string]: {
    [customerId: string]: FunnelGroupMemberConversationPagination & {
      isFetchingNew?: boolean;
      currentPageNo?: number;
      hasMore?: boolean;
    };
  };
}
interface MetricValueOptions {
  metricDays: { value: string; label: string }[];
  metricOperator: { value: string; label: string }[];
  requiresTimePeriod: boolean;
}
interface MetricOptions {
  metricNames: { value: string; label: string }[];
  metrics?: {
    [key: string]: MetricValueOptions;
  };
}

export interface AppliedCustomerFilters {
  status: string;
  tagIds: string[];
  teamMemberIds: string[];
  groupById?: string;
}

const CONVERSATION_PAGE_SIZE = 4;
const CUSTOMER_GROUP_MEMBERS_PAGE_SIZE = 20;
export const useGrowDashboardView = ({
  funnelId,
  funnelsData,
}: UseGrowDashboardViewProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getGroupAPI, getGroupAPIResponse] =
    useGetCustomerFunnelGroupsMutation();
  const [updateCustomerFunnelGroupAPI] = useUpdateCustomerFunnelGroupMutation();
  const [addNewGroupAPI, addNewGroupAPIResponse] =
    useUpdateCustomerFunnelGroupMutation();
  const [moveCustomerToDifferentGroup] = useMoveGroupMembersMutation();
  const [getGroupCustomerConversationsAPI] = useGetFunnelGroupMembersMutation();
  const [funnelGroups, setFunnelGroups] = useState<CustomerFunnelGroups[]>([]);
  const [groupMembersData, setGroupMembersData] = useState<GroupMembersData>(
    {}
  );
  const [groupMetadata, setGroupMetadata] = useState<GroupStateMetadata>({});
  const [groupCustomerMetadata, setGroupCustomerMetadata] =
    useState<GroupCustomerMetadata>({});
  const [getAllMetrics, getAllMetricsReponse] = useLazyGetAllMetricsQuery();
  const [metricOptions, setMetricOptions] = useState<MetricOptions>({
    metricNames: [],
  });
  const isInitial = useRef(true);
  const [appliedFilters, setAppliedFilters] = useState<AppliedCustomerFilters>({
    status: 'all',
    tagIds: [],
    teamMemberIds: [],
    groupById: 'default',
  });
  const [searchText, setSearchText] = useState('');

  const areAllEmpty = useMemo(() => {
    if (funnelGroups.every((group) => groupMetadata[group.id]?.isLoading)) {
      return false;
    }
    return funnelGroups.every(
      (group) => (groupMembersData[group.id]?.length || 0) === 0
    );
  }, [funnelGroups, groupMetadata, groupMembersData]);
  // Fetch group members for a specific group
  const fetchGroupMembers = useCallback(
    async ({
      groupId,
      pageSize,
      pageNo,
      append = false,
      numberOfCustomers,
      isUpdating = false,
      latestMessageTimeToken,
      lastChannelId,
    }: {
      groupId: string;
      pageSize?: number;
      pageNo?: number;
      append?: boolean;
      numberOfCustomers?: number;
      isUpdating?: boolean;
      latestMessageTimeToken?: string;
      lastChannelId?: string;
    }) => {
      if (typeof numberOfCustomers === 'number' && numberOfCustomers === 0) {
        setGroupMembersData((prev) => ({
          ...prev,
          [groupId]: [],
        }));
        setGroupMetadata((prev) => ({
          ...prev,
          [groupId]: {
            ...prev[groupId],
            isLoading: false,
            isFetchingNew: false,
          },
        }));
        return;
      }
      setGroupMetadata((prev) => ({
        ...prev,
        [groupId]: {
          ...prev[groupId],
          isLoading: append || isUpdating ? false : true,
          isFetchingNew: append,
          isUpdating,
        },
      }));

      try {
        const response = await getGroupCustomerConversationsAPI({
          groupId,
          params: {
            pageNo: pageNo || 1,
            pageSize: pageSize || CUSTOMER_GROUP_MEMBERS_PAGE_SIZE,
            sellerWorkspaceId: workspaceId,
          },
          body: {
            pageNo: pageNo || 1,
            pageSize: pageSize || CUSTOMER_GROUP_MEMBERS_PAGE_SIZE,
            status:
              appliedFilters.status === 'all' ? [] : [appliedFilters.status],
            tag: appliedFilters.tagIds,
            teamMemberIds: appliedFilters.teamMemberIds,
            conversationPageNo: 1,
            conversationPageSize: CONVERSATION_PAGE_SIZE,
            ...(latestMessageTimeToken
              ? { searchAfterTimestamp: latestMessageTimeToken }
              : {}),
            ...(lastChannelId ? { lastChannelId } : {}),
            ...(searchText.length > 2 ? { searchKey: searchText } : {}),
          },
        }).unwrap();

        setGroupMembersData((prev) => ({
          ...prev,
          [groupId]: append
            ? [
                ...(prev[groupId] || []),
                ...(response?.customerGroupMembers || []),
              ]
            : response?.customerGroupMembers || [],
        }));

        setGroupMetadata((prev) => ({
          ...prev,
          [groupId]: {
            ...prev[groupId],
            isLoading: false,
            pageNo: pageNo || 1,
            pageSize: pageSize || CUSTOMER_GROUP_MEMBERS_PAGE_SIZE,
            totalCount: response?.totalCount || 0,
            startRecord: response?.startRecord || 0,
            endRecord: response?.endRecord || 0,
            totalPages: response?.totalPages || 0,
            isFetchingNew: false,
            isUpdating: false,
          },
        }));
        const data = response?.customerGroupMembers.reduce(
          (acc, curr) => ({
            [groupId]: {
              ...acc[groupId],
              [curr.customerId]: {
                conversationEndRecord:
                  curr?.conversations?.pagination?.conversationEndRecord,
                conversationStartRecord:
                  curr?.conversations?.pagination?.conversationStartRecord,
                conversationTotalPages:
                  curr?.conversations?.pagination?.conversationTotalPages,
                conversationTotalRecords:
                  curr?.conversations?.pagination?.conversationTotalRecords,
                currentPageNo: 1,
                isFetchingNew: false,
                hasMore:
                  curr?.conversations?.data?.length === CONVERSATION_PAGE_SIZE,
              },
            },
          }),
          {} as GroupCustomerMetadata
        );
        setGroupCustomerMetadata((prev) => ({
          ...prev,
          ...data,
        }));
      } catch (error) {
        console.error(`Failed to fetch members for group ${groupId}:`, error);
        setGroupMembersData((prev) => ({
          ...prev,
          [groupId]: [],
        }));
      } finally {
        setGroupMetadata((prev) => ({
          ...prev,
          [groupId]: {
            ...prev[groupId],
            isLoading: false,
            isFetchingNew: false,
            isUpdating: false,
          },
        }));
      }
    },
    [workspaceId, appliedFilters, searchText]
  );

  const loadMoreGroupMembers = useCallback(
    (groupId: string) => {
      const meta = groupMetadata[groupId];
      if (!meta) return;

      const hasMore = meta.pageNo < (meta.totalPages || Infinity);
      const lastMember = groupMembersData[groupId]?.at(-1);
      if (!meta.isFetchingNew && !meta.isLoading && hasMore) {
        fetchGroupMembers({
          groupId,
          pageNo: (meta.pageNo || 1) + 1,
          pageSize: meta.pageSize || 10,
          append: true,
          latestMessageTimeToken: lastMember?.latestMessageTimeToken,
          lastChannelId: lastMember?.id,
        });
      }
    },
    [groupMetadata, fetchGroupMembers, groupMembersData]
  );

  // Fetch all group members when groups are loaded
  const fetchAllGroupMembers = useCallback(
    async (groups: CustomerFunnelGroups[], isUpdating?: boolean) => {
      const fetchPromises = groups.map((group) =>
        fetchGroupMembers({
          groupId: group.id,
          numberOfCustomers: group.stats?.total_customers,
          isUpdating,
        })
      );
      await Promise.all(fetchPromises);
    },
    [fetchGroupMembers]
  );
  const fetchMoreConversations = async ({
    customerId,
    groupId,
    nextPageNo,
  }: {
    groupId: string;
    customerId: string;
    nextPageNo: number;
  }) => {
    try {
      setGroupCustomerMetadata((prev) => ({
        ...prev,
        [groupId]: {
          ...prev[groupId],
          [customerId]: {
            ...prev[groupId][customerId],
            isFetchingNew: true,
          },
        },
      }));
      const response = await getGroupCustomerConversationsAPI({
        body: {
          pageNo: groupMetadata[groupId]?.pageNo || 1,
          pageSize:
            groupMetadata[groupId]?.pageSize ||
            CUSTOMER_GROUP_MEMBERS_PAGE_SIZE,
          status:
            appliedFilters.status === 'all' ? [] : [appliedFilters.status],
          tag: appliedFilters.tagIds,
          teamMemberIds: appliedFilters.teamMemberIds,
          customerId,
          conversationPageNo: nextPageNo,
          conversationPageSize: CONVERSATION_PAGE_SIZE,
          ...(searchText.length > 2 ? { searchKey: searchText } : {}),
        },
        groupId,
        params: {
          pageNo: groupMetadata[groupId]?.pageNo || 1,
          pageSize:
            groupMetadata[groupId]?.pageSize ||
            CUSTOMER_GROUP_MEMBERS_PAGE_SIZE,
          sellerWorkspaceId: workspaceId,
        },
      }).unwrap();

      setGroupCustomerMetadata((prev) => ({
        ...prev,
        [groupId]: {
          ...prev[groupId],
          [customerId]: {
            ...prev[groupId][customerId],
            isFetchingNew: false,
            currentPageNo:
              (groupCustomerMetadata[groupId]?.[customerId]?.currentPageNo ||
                0) + 1,
            conversationStartRecord:
              response?.customerGroupMembers?.[0]?.conversations?.pagination
                ?.conversationStartRecord,
            conversationEndRecord:
              response?.customerGroupMembers?.[0]?.conversations?.pagination
                ?.conversationEndRecord,
            conversationTotalPages:
              response?.customerGroupMembers?.[0]?.conversations?.pagination
                ?.conversationTotalPages,
            conversationTotalRecords:
              response?.customerGroupMembers?.[0]?.conversations?.pagination
                ?.conversationTotalRecords,
            hasMore:
              response?.customerGroupMembers?.[0]?.conversations?.data
                ?.length === CONVERSATION_PAGE_SIZE,
          },
        },
      }));
      const newData = groupMembersData[groupId].map((item) => {
        if (item.customerId === customerId) {
          return {
            ...item,
            conversations: {
              ...item.conversations,
              data: [
                ...(item.conversations?.data || []),
                ...(response?.customerGroupMembers?.[0]?.conversations?.data ||
                  []),
              ],
            },
          };
        }
        return item;
      });

      setGroupMembersData((prev) => ({
        ...prev,
        [groupId]: newData,
      }));
    } catch (error) {
      console.error(
        `Failed to fetch more conversations for customer ${customerId}:`,
        error
      );
      setGroupCustomerMetadata((prev) => ({
        ...prev,
        [groupId]: {
          ...prev[groupId],
          [customerId]: {
            ...prev[groupId][customerId],
            isFetchingNew: false,
          },
        },
      }));
    }
  };
  const onAddGroup = useCallback(
    (groupIds: string[]) => {
      addNewGroupAPI({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          action: 'add_group',
          data: {
            funnelId,
            groupIds,
          },
        },
      });
    },
    [funnelId]
  );
  // Handle group reordering
  const handleDragEnd = useCallback(
    async (sourceIndex: number, destinationIndex: number) => {
      let newItems = Array.from(funnelGroups);
      const tempItems = Array.from(funnelGroups);
      const [reorderedItem] = newItems.splice(sourceIndex, 1);
      newItems.splice(destinationIndex, 0, reorderedItem);
      newItems = newItems.map((item, i) => {
        return {
          ...item,
          sequence: i + 1,
        };
      });
      setFunnelGroups(newItems);

      try {
        const data = await updateCustomerFunnelGroupAPI({
          body: {
            action: 'reorder_groups',
            data: {
              funnelId,
              groups: newItems.map((item) => {
                return {
                  sequence: item.sequence,
                  groupId: item.id,
                };
              }),
            },
          },
          params: {
            sellerWorkspaceId: workspaceId,
          },
        }).unwrap();
        if (!data.success) {
          setFunnelGroups(tempItems);
          setFunnelGroups(tempItems);
          triggerToastMessage({
            message: 'Failed to rearranged groups',
            type: 'error',
          });
          return;
        }
        triggerToastMessage({
          message: 'Groups rearranged successfully',
          type: 'success',
        });
      } catch (error) {
        console.error('Failed to update group order:', error);
        setFunnelGroups(tempItems);
        triggerToastMessage({
          message: 'Failed to rearranged Groups',
          type: 'error',
        });
      }
    },
    [funnelGroups, funnelId]
  );

  // Handle item movement between groups
  const handleItemMove = async (
    draggableId: string,
    sourceGroupId: string,
    destinationGroupId: string,
    sourceIndex: number,
    destinationIndex: number
  ) => {
    const sourceGroupMembers = groupMembersData[sourceGroupId] || [];
    const destGroupMembers = groupMembersData[destinationGroupId] || [];

    const itemToMove = sourceGroupMembers[sourceIndex];
    if (!itemToMove) {
      return;
    }
    const initialSourceMembers = [...sourceGroupMembers];
    const initialDestMembers = [...destGroupMembers];
    const newSourceMembers = [...sourceGroupMembers];
    const newDestMembers = [...destGroupMembers];

    newSourceMembers.splice(sourceIndex, 1);

    const sourceGroupCustomerMetadata = groupCustomerMetadata[sourceGroupId];
    const destinationGroupCustomerMetadata =
      groupCustomerMetadata[destinationGroupId];
    if (sourceGroupId === destinationGroupId) {
      return;
    } else {
      // Moving between different groups
      newDestMembers.splice(destinationIndex, 0, itemToMove);
      setGroupMembersData((prev) => ({
        ...prev,
        [sourceGroupId]: newSourceMembers,
        [destinationGroupId]: newDestMembers,
      }));
      setGroupCustomerMetadata((prev) => {
        const newData = { ...prev };
        const temp = { ...newData[sourceGroupId]?.[itemToMove.customerId] };
        delete newData[sourceGroupId]?.[itemToMove.customerId];
        if (!newData[destinationGroupId]) {
          newData[destinationGroupId] = {};
        }
        newData[destinationGroupId][itemToMove.customerId] = temp;
        return newData;
      });
    }

    if (sourceGroupId !== destinationGroupId) {
      try {
        await moveCustomerToDifferentGroup({
          body: {
            customerIds: [itemToMove.customerId],
            fromGroupId: sourceGroupId,
            toGroupId: destinationGroupId,
          },
          sellerWorkspaceId: workspaceId,
        }).unwrap();
        const groupsToUpdate = funnelGroups.filter(
          (i) => i.id === sourceGroupId || i.id === destinationGroupId
        );
        setTimeout(async () => {
          await fetchAllGroupMembers(groupsToUpdate, true);
        }, 2000);
        triggerToastMessage({
          message: `Customer ${itemToMove.name} moved successfully`,
          type: 'success',
        });
      } catch (error) {
        setGroupMembersData((prev) => ({
          ...prev,
          [sourceGroupId]: initialSourceMembers,
          [destinationGroupId]: initialDestMembers,
        }));
        setGroupCustomerMetadata((prev) => ({
          ...prev,
          [sourceGroupId]: sourceGroupCustomerMetadata,
          [destinationGroupId]: destinationGroupCustomerMetadata,
        }));
        triggerToastMessage({
          message:
            (error as any)?.data?.message ??
            `Failed to move Customer ${itemToMove.companyName}`,
          type: 'error',
        });
      }
    }
  };
  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId, type } = result;
    console.log('result', result);
    // If no destination, exit
    if (!destination) return;

    // If dropped in the same position, exit
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }
    console.log('movedType', type);
    // Handle group reordering
    if (type === 'GROUP') {
      handleDragEnd(source.index, destination.index);
      return;
    }

    // Handle item movement between groups
    if (type === 'ITEM') {
      handleItemMove(
        draggableId,
        source.droppableId,
        destination.droppableId,
        source.index,
        destination.index
      );
    }
  };
  const fetchGroups = () => {
    getGroupAPI({
      sellerWorkspaceId: workspaceId,
      params: {
        funnel_id: funnelId,
        sellerWorkspaceId: workspaceId,
      },
    });
  };

  const onMoveCustomerToDifferentGroup = async ({
    customerId,
    destinationGroupId,
    sourceGroupId,
    toDifferentFunnel,
  }: {
    sourceGroupId: string;
    destinationGroupId: string;
    customerId: string;
    toDifferentFunnel?: boolean;
  }) => {
    const sourceGroupData = [...(groupMembersData[sourceGroupId] || [])];
    const destinationGroupData = [
      ...(groupMembersData[destinationGroupId] || []),
    ];
    const customerData = sourceGroupData.find(
      (item) => item.customerId === customerId
    );

    const sourceGroupCustomerMetadata =
      groupCustomerMetadata[sourceGroupId] || {};
    const destinationGroupCustomerMetadata =
      groupCustomerMetadata[destinationGroupId] || {};

    try {
      const newSourceGroupData = sourceGroupData.filter(
        (item) => item.customerId !== customerId
      );

      // only add to destination if NOT moving to different funnel
      const newDestinationGroupData = [...destinationGroupData];
      if (!toDifferentFunnel && customerData) {
        newDestinationGroupData.push(customerData);
      }

      console.log('Before move:', {
        source: sourceGroupData.map((i) => i.customerId),
        dest: destinationGroupData.map((i) => i.customerId),
        moving: customerId,
      });

      console.log('After move (expected):', {
        source: newSourceGroupData.map((i) => i.customerId),
        dest: newDestinationGroupData.map((i) => i.customerId),
      });

      setGroupMembersData((prev) => ({
        ...prev,
        [sourceGroupId]: newSourceGroupData,
        ...(toDifferentFunnel
          ? {}
          : { [destinationGroupId]: newDestinationGroupData }),
      }));

      setGroupCustomerMetadata((prev) => {
        const newData = { ...prev };
        const temp = { ...newData[sourceGroupId]?.[customerId] };

        delete newData[sourceGroupId]?.[customerId];

        if (!toDifferentFunnel) {
          if (!newData[destinationGroupId]) {
            newData[destinationGroupId] = {};
          }
          newData[destinationGroupId][customerId] = temp;
        }

        return newData;
      });

      await moveCustomerToDifferentGroup({
        body: {
          customerIds: [customerId],
          fromGroupId: sourceGroupId,
          toGroupId: destinationGroupId,
        },
        sellerWorkspaceId: workspaceId,
      }).unwrap();
      let groupsToUpdate: CustomerFunnelGroups[] = [];
      if (toDifferentFunnel) {
        groupsToUpdate = funnelGroups.filter((i) => i.id === sourceGroupId);
      } else {
        groupsToUpdate = funnelGroups.filter(
          (i) => i.id === sourceGroupId || i.id === destinationGroupId
        );
      }
      setTimeout(async () => {
        await fetchAllGroupMembers(groupsToUpdate, true);
      }, 2000);
      triggerToastMessage({
        message: `Customer ${customerData?.name} moved successfully`,
        type: 'success',
      });
    } catch (error) {
      console.error(error);
      setGroupMembersData((prev) => ({
        ...prev,
        [sourceGroupId]: sourceGroupData,
        [destinationGroupId]: destinationGroupData,
      }));
      setGroupCustomerMetadata((prev) => ({
        ...prev,
        [sourceGroupId]: sourceGroupCustomerMetadata,
        [destinationGroupId]: destinationGroupCustomerMetadata,
      }));
      triggerToastMessage({
        message:
          (error as any)?.data?.message ??
          `Failed to move Customer ${customerData?.companyName ?? customerId}`,
        type: 'error',
      });
    }
  };
  const getMetricOperator = (val: string) => {
    switch (val) {
      case 'EQUAL':
        return 'equal to';
      case 'GREATER':
        return 'greater than';
      case 'LESS':
        return 'less than';
      case 'GREATER_EQUAL':
        return 'greater than or equal to';
      case 'LESS_EQUAL':
        return 'less than or equal to';
      case 'BETWEEN':
        return 'in between';
      default:
        return '';
    }
  };
  // Load groups effect
  useEffect(() => {
    if (!getGroupAPIResponse?.isLoading && getGroupAPIResponse?.data) {
      const sortedGroups = [
        ...(getGroupAPIResponse?.data?.data?.groups || []),
      ]?.sort((a, b) => a.sequence - b.sequence);
      setFunnelGroups(sortedGroups);
      setGroupMetadata(() => {
        const data = sortedGroups.reduce((acc, group) => {
          acc[group.id] = {
            pageNo: 1,
            pageSize: CUSTOMER_GROUP_MEMBERS_PAGE_SIZE,
            isLoading: false,
          };
          return acc;
        }, {} as GroupStateMetadata);
        return data;
      });
      // Fetch members for all groups
      fetchAllGroupMembers(sortedGroups);
      isInitial.current = false;
    }
  }, [getGroupAPIResponse]);

  useEffect(() => {
    if (isInitial.current) return;
    fetchAllGroupMembers(funnelGroups);
  }, [appliedFilters]);
  useEffect(() => {
    if (isInitial.current) return () => {};
    const timeout = setTimeout(() => {
      if (searchText.length > 2 || searchText.length === 0) {
        fetchAllGroupMembers(funnelGroups);
      }
    }, 500);
    return () => clearTimeout(timeout);
  }, [searchText]);
  useEffect(() => {
    if (!funnelId) return;
    isInitial.current = true;
    setAppliedFilters({
      status: 'all',
      tagIds: [],
      teamMemberIds: [],
      groupById: '',
    });
    setSearchText('');
    getGroupAPI({
      sellerWorkspaceId: workspaceId,
      params: {
        funnel_id: funnelId,
        sellerWorkspaceId: workspaceId,
      },
    });
  }, [funnelId]);

  useEffect(() => {
    if (addNewGroupAPIResponse.isSuccess) {
      getGroupAPI({
        sellerWorkspaceId: workspaceId,
        params: {
          funnel_id: funnelId,
          sellerWorkspaceId: workspaceId,
        },
      });
      triggerToastMessage({
        message: 'Group added successfully',
        type: 'success',
      });
    }
  }, [addNewGroupAPIResponse]);

  useEffect(() => {
    getAllMetrics({
      sellerWorkspaceId: workspaceId,
      active: true,
    });
  }, []);
  useEffect(() => {
    if (getAllMetricsReponse?.isSuccess && getAllMetricsReponse?.data) {
      const metricNames = getAllMetricsReponse?.data?.map((x) => ({
        value: x?.id,
        label: x?.name,
      }));

      let metrics = {};
      getAllMetricsReponse?.data?.forEach((item) => {
        const metricDays = item?.availableTimePeriods?.map((x) => ({
          label: `Last ${x} Days`,
          value: x,
        }));
        const metricOperator = item?.validOperators?.map((x) => ({
          label: getMetricOperator(x),
          value: x,
        }));
        metrics = {
          ...metrics,
          [item?.id]: {
            metricDays,
            metricOperator,
            requiresTimePeriod: item?.requiresTimePeriod,
          },
        };
      });
      setMetricOptions({
        metricNames,
        metrics,
      });
    }
  }, [getAllMetricsReponse]);

  return {
    getGroupAPIResponse,
    funnelGroups,
    groupMembersData,
    groupMetadata,
    onDragEnd,
    loadMoreGroupMembers,
    fetchMoreConversations,
    groupCustomerMetadata,
    onAddGroup,
    addNewGroupAPIResponse,
    fetchGroups,
    onMoveCustomerToDifferentGroup,
    getMetricOperator,
    metricOptions,
    appliedFilters,
    setAppliedFilters,
    searchText,
    setSearchText,
    areAllEmpty,
  };
};
