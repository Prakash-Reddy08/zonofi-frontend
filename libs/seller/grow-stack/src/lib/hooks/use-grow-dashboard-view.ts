import {
  CustomerGroupMember,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerFunnelGroupsQuery,
  useUpdateCustomerFunnelGroupMutation,
  useLazyGetGroupMembersQuery,
  CustomerGroupType,
  CustomerFunnelGroups,
  CustomerFunnelResponse,
  useMoveGroupMembersMutation,
  useLazyGetConversationsQuery,
  ConversationPagination,
  useLazyGetAllMetricsQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState, useCallback, useRef } from 'react';
import { DropResult } from '@hello-pangea/dnd';
import { camelCase, capitalize, upperFirst } from 'lodash';

export enum FunnelTypeEnum {
  MARKETING = 'MARKETING',
  SALES = 'SALES',
  CONVERSATION = 'CONVERSATION',
}
interface UseGrowDashboardViewProps {
  funnelId: string;
  funnelType: FunnelTypeEnum;
  funnelsData?: CustomerFunnelResponse['data']['funnels'];
  setToastState: React.Dispatch<
    React.SetStateAction<{
      isOpen: boolean;
      message: string;
      type: 'success' | 'failure';
    }>
  >;
}

interface GroupMembersData {
  [groupId: string]: CustomerGroupMember[];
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
    [customerId: string]: ConversationPagination & {
      isFetchingNew?: boolean;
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
  searchKey: string;
}
export const useGrowDashboardView = ({
  funnelId,
  funnelType,
  funnelsData,
  setToastState,
}: UseGrowDashboardViewProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getGroupAPI, getGroupAPIResponse] =
    useLazyGetCustomerFunnelGroupsQuery();
  const [getRemainingGroupsAPI] = useLazyGetCustomerFunnelGroupsQuery();
  const [updateCustomerFunnelGroupAPI] = useUpdateCustomerFunnelGroupMutation();
  const [addNewGroupAPI, addNewGroupAPIResponse] =
    useUpdateCustomerFunnelGroupMutation();
  const [moveCustomerToDifferentGroup] = useMoveGroupMembersMutation();
  const [getMoreConversations] = useLazyGetConversationsQuery();
  const [getGroupCustomerConversationsAPI] = useLazyGetGroupMembersQuery();
  const [items, setItems] = useState<CustomerFunnelGroups[]>([]);
  const [remainingFunnelGroups, setRemainingFunnelGroups] = useState<
    RemainingFunnelGroups[]
  >([]);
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
    searchKey: '',
  });
  // Fetch group members for a specific group
  const fetchGroupMembers = useCallback(
    async ({
      groupId,
      pageSize,
      pageNo,
      append = false,
      numberOfCustomers,
    }: {
      groupId: string;
      pageSize?: number;
      pageNo?: number;
      append?: boolean;
      numberOfCustomers?: number;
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
          isLoading: append ? false : true,
          isFetchingNew: append,
        },
      }));

      try {
        const response = await getGroupCustomerConversationsAPI({
          groupId,
          pageNo: pageNo || 1,
          pageSize: pageSize || 20,
          sellerWorkspaceId: workspaceId,
          isConversation: true,
          ...(appliedFilters.status === 'all'
            ? {}
            : { status: upperFirst(camelCase(appliedFilters.status)) }),
          ...(appliedFilters.tagIds.length > 0
            ? { tag: appliedFilters.tagIds?.[0] }
            : {}),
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
            pageSize: pageSize || 20,
            totalCount: response?.totalCount || 0,
            startRecord: response?.startRecord || 0,
            endRecord: response?.endRecord || 0,
            totalPages: response?.totalPages || 0,
            isFetchingNew: false,
          },
        }));
        const data = response?.customerGroupMembers.reduce(
          (acc, curr) => ({
            [groupId]: {
              ...acc[groupId],
              [curr.customerId]: {
                hasMore: curr?.conversations?.pagination?.hasMore,
                nextCursor: curr?.conversations?.pagination?.nextCursor,
                total: curr?.conversations?.pagination?.total,
                isFetchingNew: false,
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
          },
        }));
      }
    },
    [workspaceId, appliedFilters]
  );

  const loadMoreGroupMembers = useCallback(
    (groupId: string) => {
      const meta = groupMetadata[groupId];
      if (!meta) return;

      const hasMore = meta.pageNo < (meta.totalPages || Infinity);

      if (!meta.isFetchingNew && !meta.isLoading && hasMore) {
        fetchGroupMembers({
          groupId,
          pageNo: (meta.pageNo || 1) + 1,
          pageSize: meta.pageSize || 10,
          append: true,
        });
      }
    },
    [groupMetadata, fetchGroupMembers]
  );

  // Fetch all group members when groups are loaded
  const fetchAllGroupMembers = useCallback(
    async (groups: CustomerFunnelGroups[]) => {
      const fetchPromises = groups.map((group) =>
        fetchGroupMembers({
          groupId: group.id,
          numberOfCustomers: group.stats?.total_customers,
        })
      );
      await Promise.all(fetchPromises);
    },
    [fetchGroupMembers]
  );
  const fetchMoreConversations = async ({
    customerId,
    groupId,
    lastMessageAt,
  }: {
    groupId: string;
    customerId: string;
    lastMessageAt: string;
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
      const response = await getMoreConversations({
        limit: 3,
        sellerWorkspaceId: workspaceId,
        lastMessageAt: lastMessageAt,
        customerId,
      }).unwrap();

      setGroupCustomerMetadata((prev) => ({
        ...prev,
        [groupId]: {
          ...prev[groupId],
          [customerId]: {
            ...prev[groupId][customerId],
            isFetchingNew: false,
            nextCursor: response?.pagination?.nextCursor,
            hasMore: response?.pagination?.hasMore,
            total: response?.pagination?.total,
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
                ...(response?.data || []),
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
  const onAddGroup = useCallback((groupIds: string[]) => {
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
  }, []);
  // Handle group reordering
  const handleDragEnd = useCallback(
    async (sourceIndex: number, destinationIndex: number) => {
      let newItems = Array.from(items);
      const tempItems = Array.from(items);
      const [reorderedItem] = newItems.splice(sourceIndex, 1);
      newItems.splice(destinationIndex, 0, reorderedItem);
      newItems = newItems.map((item, i) => {
        return {
          ...item,
          sequence: i + 1,
        };
      });
      setItems(newItems);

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
          setItems(tempItems);
          setItems(tempItems);
          setToastState({
            isOpen: true,
            message: 'Failed to rearranged tabs',
            type: 'failure',
          });
          return;
        }
        setToastState({
          isOpen: true,
          message: 'Tabs rearranged successfully',
          type: 'success',
        });
      } catch (error) {
        console.error('Failed to update group order:', error);
        setItems(tempItems);
        setToastState({
          isOpen: true,
          message: 'Failed to rearranged tabs',
          type: 'failure',
        });
      }
    },
    [items, funnelId]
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
        setToastState({
          isOpen: true,
          message: `Customer ${itemToMove.companyName} moved successfully`,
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
        setToastState({
          isOpen: true,
          message:
            (error as any)?.data?.message ??
            `Failed to move Customer ${itemToMove.companyName}`,
          type: 'failure',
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

      setToastState({
        isOpen: true,
        message: `Customer ${
          customerData?.companyName ?? customerId
        } moved successfully`,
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
      setToastState({
        isOpen: true,
        message:
          (error as any)?.data?.message ??
          `Failed to move Customer ${customerData?.customerName ?? customerId}`,
        type: 'failure',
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
    if (!getGroupAPIResponse?.isFetching && getGroupAPIResponse?.data) {
      const sortedGroups = [
        ...(getGroupAPIResponse?.data?.data?.groups || []),
      ]?.sort((a, b) => a.sequence - b.sequence);
      setItems(sortedGroups);
      setGroupMetadata(() => {
        const data = sortedGroups.reduce((acc, group) => {
          acc[group.id] = {
            pageNo: 1,
            pageSize: 20,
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
    fetchAllGroupMembers(items);
  }, [appliedFilters]);
  useEffect(() => {
    if (!funnelId) return;
    getGroupAPI({
      sellerWorkspaceId: workspaceId,
      params: {
        funnel_id: funnelId,
        sellerWorkspaceId: workspaceId,
      },
    });
  }, [funnelId]);

  useEffect(() => {
    if (funnelsData) {
      const remainingFunnels = funnelsData?.filter(
        (funnel) => funnel.id !== funnelId
      );
      remainingFunnels.forEach(async (data) => {
        const groups = await getRemainingGroupsAPI({
          sellerWorkspaceId: workspaceId,
          params: {
            sellerWorkspaceId: workspaceId,
            funnel_id: data.id,
          },
        }).unwrap();
        setRemainingFunnelGroups((prev) => {
          const newData = [...prev];
          newData.push({
            funnelId: data.id,
            funnelName: data.name,
            type: data.type,
            groups: groups.data?.groups || [],
          });
          return newData;
        });
      });
    }
  }, [funnelsData, funnelId]);
  useEffect(() => {
    if (addNewGroupAPIResponse.isSuccess) {
      getGroupAPI({
        sellerWorkspaceId: workspaceId,
        params: {
          funnel_id: funnelId,
          sellerWorkspaceId: workspaceId,
        },
      });
      setToastState({
        isOpen: true,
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
      getAllMetricsReponse?.data?.map((item) => {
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
    items,
    groupMembersData,
    groupMetadata,
    onDragEnd,
    loadMoreGroupMembers,
    remainingFunnelGroups,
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
  };
};
