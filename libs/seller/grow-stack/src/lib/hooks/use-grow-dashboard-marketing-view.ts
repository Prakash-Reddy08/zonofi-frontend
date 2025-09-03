import {
  CustomerFunnelGroupsResponse,
  CustomerGroupMember,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerFunnelGroupsQuery,
  useUpdateCustomerFunnelGroupMutation,
  useLazyGetGroupMembersQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState, useCallback } from 'react';
import { DropResult } from '@hello-pangea/dnd';
interface UseGrowDashboardMarketingViewProps {
  id: string;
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
  };
}

export const useGrowDashboardMarketingView = ({
  id,
}: UseGrowDashboardMarketingViewProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getMarketingGroupAPI, getMarketingGroupAPIResponse] =
    useLazyGetCustomerFunnelGroupsQuery();
  const [updateCustomerFunnelGroupAPI, updateCustomerFunnelGroupAPIResponse] =
    useUpdateCustomerFunnelGroupMutation();
  const [getGroupMembersAPI, getGroupMembersAPIResponse] =
    useLazyGetGroupMembersQuery();

  const [items, setItems] = useState<CustomerFunnelGroupsResponse>([]);
  const [groupMembersData, setGroupMembersData] = useState<GroupMembersData>(
    {}
  );
  const [groupMetadata, setGroupMetadata] = useState<GroupStateMetadata>({});
  const [isMovingItem, setIsMovingItem] = useState(false);

  // Fetch group members for a specific group
  const fetchGroupMembers = useCallback(
    async ({
      groupId,
      pageSize,
      pageNo,
    }: {
      groupId: string;
      pageSize?: number;
      pageNo?: number;
    }) => {
      setGroupMetadata((prev) => ({
        ...prev,
        [groupId]: {
          ...prev[groupId],
          isLoading: true,
        },
      }));

      try {
        const response = await getGroupMembersAPI({
          groupId,
          pageNo: pageNo || 1,
          pageSize: pageSize || 20,
          sellerWorkspaceId: workspaceId,
          isConversation: true,
        }).unwrap();

        setGroupMembersData((prev) => ({
          ...prev,
          [groupId]: response?.customerGroupMembers || [],
        }));
        setGroupMetadata((prev) => ({
          ...prev,
          [groupId]: {
            ...prev[groupId],
            isLoading: false,
            totalCount: response?.totalCount || 0,
            startRecord: response?.startRecord || 0,
            endRecord: response?.endRecord || 0,
            totalPages: response?.totalPages || 0,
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
          },
        }));
      }
    },
    []
  );

  // Fetch all group members when groups are loaded
  const fetchAllGroupMembers = useCallback(
    async (groups: CustomerFunnelGroupsResponse) => {
      const fetchPromises = groups.map((group) =>
        fetchGroupMembers({ groupId: group.groupId })
      );
      await Promise.allSettled(fetchPromises);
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
    [items, id]
  );

  // Handle item movement between groups
  const handleItemMove = async (
    draggableId: string,
    sourceGroupId: string,
    destinationGroupId: string,
    sourceIndex: number,
    destinationIndex: number
  ) => {
    setIsMovingItem(true);

    const itemId = draggableId.split('-').slice(1).join('-');

    const sourceGroupMembers = groupMembersData[sourceGroupId] || [];
    const destGroupMembers = groupMembersData[destinationGroupId] || [];

    const itemToMove = sourceGroupMembers[sourceIndex];
    if (!itemToMove) {
      setIsMovingItem(false);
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
    } finally {
      setIsMovingItem(false);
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
    if (
      !getMarketingGroupAPIResponse?.isFetching &&
      getMarketingGroupAPIResponse?.data
    ) {
      const sortedGroups = [
        ...(getMarketingGroupAPIResponse?.data || []),
      ]?.sort((a, b) => a.sequence - b.sequence);
      setItems(sortedGroups);
      setGroupMetadata(() => {
        const data = sortedGroups.reduce((acc, group) => {
          acc[group.groupId] = {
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
  }, [getMarketingGroupAPIResponse]);

  useEffect(() => {
    if (!id) return;
    getMarketingGroupAPI({
      funnelId: id,
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  }, [id, getMarketingGroupAPI, workspaceId]);

  return {
    getMarketingGroupAPIResponse,
    items,
    handleDragEnd,
    handleItemMove,
    groupMembersData,
    groupMetadata,
    isMovingItem,
    onDragEnd,
  };
};
