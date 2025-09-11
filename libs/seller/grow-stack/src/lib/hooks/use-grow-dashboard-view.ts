import {
  CustomerFunnelGroupsResponse,
  CustomerGroupMember,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerFunnelGroupsQuery,
  useUpdateCustomerFunnelGroupMutation,
  useLazyGetGroupMembersQuery,
  CustomerGroupType,
  CustomerGroups,
  CustomerFunnelGroups,
  useLazyGetFunnelGroupCustomerConversationsQuery,
  FunnelGroupCustomers,
  CustomerFunnelResponse,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState, useCallback } from 'react';
import { DropResult } from '@hello-pangea/dnd';

export enum FunnelTypeEnum {
  MARKETING = 'MARKETING',
  SALES = 'SALES',
  CONVERSATION = 'CONVERSATION',
}
interface UseGrowDashboardViewProps {
  funnelId: string;
  funnelType: FunnelTypeEnum;
  funnelsData?: CustomerFunnelResponse['data']['funnels'];
}

interface GroupMembersData {
  [groupId: string]: FunnelGroupCustomers[];
}

interface GroupStateMetadata {
  [groupId: string]: {
    isLoading: boolean;
    pageNo: number;
    pageSize: number;
    totalCount?: number;
    // startRecord?: number;
    // endRecord?: number;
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
  groups: CustomerFunnelGroups[];
}
export const useGrowDashboardView = ({
  funnelId,
  funnelType,
  funnelsData,
}: UseGrowDashboardViewProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getGroupAPI, getGroupAPIResponse] =
    useLazyGetCustomerFunnelGroupsQuery();
  const [getRemainingGroupsAPI] = useLazyGetCustomerFunnelGroupsQuery();
  const [updateCustomerFunnelGroupAPI, updateCustomerFunnelGroupAPIResponse] =
    useUpdateCustomerFunnelGroupMutation();
  const [
    getGroupCustomerConversationsAPI,
    getGroupCustomerConversationsAPIResponse,
  ] = useLazyGetFunnelGroupCustomerConversationsQuery();
  const [items, setItems] = useState<CustomerFunnelGroups[]>([]);
  const [remainingFunnelGroups, setRemainingFunnelGroups] = useState<
    RemainingFunnelGroups[]
  >([]);
  const [groupMembersData, setGroupMembersData] = useState<GroupMembersData>(
    {}
  );
  const [groupMetadata, setGroupMetadata] = useState<GroupStateMetadata>({});

  // Fetch group members for a specific group
  const fetchGroupMembers = useCallback(
    async ({
      groupId,
      pageSize,
      pageNo,
      append = false,
    }: {
      groupId: string;
      pageSize?: number;
      pageNo?: number;
      append?: boolean;
    }) => {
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
          params: {
            groupId,
            page: pageNo || 1,
            limit: pageSize || 20,
          },
          sellerWorkspaceId: workspaceId,
        }).unwrap();

        setGroupMembersData((prev) => ({
          ...prev,
          [groupId]: append
            ? [...(prev[groupId] || []), ...(response?.data?.customers || [])]
            : response?.data?.customers || [],
        }));

        setGroupMetadata((prev) => ({
          ...prev,
          [groupId]: {
            ...prev[groupId],
            isLoading: false,
            pageNo: pageNo || 1,
            pageSize: pageSize || 20,
            totalCount: response?.data?.pagination?.total_items || 0,
            // startRecord: response?.startRecord || 0,
            // endRecord: response?.endRecord || 0,
            totalPages: response?.data?.pagination?.total_pages || 0,
            isFetchingNew: false,
          },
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
    [workspaceId]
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
          pageSize: meta.pageSize || 20,
          append: true,
        });
      }
    },
    [groupMetadata, fetchGroupMembers]
  );

  // Fetch all group members when groups are loaded
  const fetchAllGroupMembers = useCallback(
    async (groups: CustomerFunnelGroups[]) => {
      const fetchPromises = groups?.map((group) =>
        fetchGroupMembers({ groupId: group.id })
      );
      await Promise.all(fetchPromises);
    },
    [fetchGroupMembers]
  );

  // Handle group reordering
  const handleDragEnd = useCallback(
    async (sourceIndex: number, destinationIndex: number) => {
      const newItems = Array.from(items);
      const [reorderedItem] = newItems.splice(sourceIndex, 1);
      newItems.splice(destinationIndex, 0, reorderedItem);

      setItems(newItems);

      // try {
      //   await updateCustomerFunnelGroupAPI({
      //     funnelId: id,
      //     body: {
      //       groupId: reorderedItem.groupId,
      //       sequence: destinationIndex + 1,
      //     },
      //     params: {
      //       sellerWorkspaceId: workspaceId,
      //     },
      //   }).unwrap();
      // } catch (error) {
      //   console.error('Failed to update group order:', error);
      //   setItems(items);
      // }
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
    const itemId = draggableId.split('-').slice(1).join('-');

    const sourceGroupMembers = groupMembersData[sourceGroupId] || [];
    const destGroupMembers = groupMembersData[destinationGroupId] || [];

    const itemToMove = sourceGroupMembers[sourceIndex];
    if (!itemToMove) {
      return;
    }

    const newSourceMembers = [...sourceGroupMembers];
    const newDestMembers = [...destGroupMembers];

    newSourceMembers.splice(sourceIndex, 1);

    if (sourceGroupId === destinationGroupId) {
      // Moving within the same group
      newSourceMembers.splice(destinationIndex, 0, itemToMove);
      setGroupMembersData((prev) => ({
        ...prev,
        [sourceGroupId]: newSourceMembers,
      }));
    } else {
      // Moving between different groups
      newDestMembers.splice(destinationIndex, 0, itemToMove);
      setGroupMembersData((prev) => ({
        ...prev,
        [sourceGroupId]: newSourceMembers,
        [destinationGroupId]: newDestMembers,
      }));
    }

    try {
      // Make API calls to update the backend
      const apiCalls = [];

      if (sourceGroupId !== destinationGroupId) {
        // API call to move item between groups
        // You'll need to implement this API endpoint
        /*
        apiCalls.push(
          moveItemBetweenGroupsAPI({
            itemId: itemId,
            sourceGroupId,
            destinationGroupId,
            newPosition: destinationIndex,
            params: {
              sellerWorkspaceId: workspaceId,
            },
          }).unwrap()
        );
        */
      } else {
        // API call to reorder item within the same group
        // You'll need to implement this API endpoint
        /*
        apiCalls.push(
          reorderItemInGroupAPI({
            itemId: itemId,
            groupId: sourceGroupId,
            newPosition: destinationIndex,
            params: {
              sellerWorkspaceId: workspaceId,
            },
          }).unwrap()
        );
        */
      }

      // // Execute all API calls
      // if (apiCalls.length > 0) {
      //   const results = await Promise.allSettled(apiCalls);

      //   // Check if any API calls failed
      //   const failedCalls = results.filter(result => result.status === 'rejected');
      //   if (failedCalls.length > 0) {
      //     console.error('Some API calls failed:', failedCalls);
      //     throw new Error('Failed to update item positions');
      //   }
      // }

      console.log('Item moved successfully:', {
        itemId,
        sourceGroupId,
        destinationGroupId,
        sourceIndex,
        destinationIndex,
      });
    } catch (error) {
      console.error('Failed to move item:', error);

      // Revert optimistic update on failure
      setGroupMembersData((prev) => ({
        ...prev,
        [sourceGroupId]: sourceGroupMembers,
        [destinationGroupId]: destGroupMembers,
      }));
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
    }
  }, [getGroupAPIResponse]);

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
            groups: groups.data?.groups || [],
          });
          return newData;
        });
      });
    }
  }, [funnelsData, funnelId]);
  return {
    getGroupAPIResponse,
    items,
    groupMembersData,
    groupMetadata,
    onDragEnd,
    loadMoreGroupMembers,
    remainingFunnelGroups,
  };
};
