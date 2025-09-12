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
  groups: CustomerFunnelGroups[];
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
  const [updateCustomerFunnelGroupAPI, updateCustomerFunnelGroupAPIResponse] =
    useUpdateCustomerFunnelGroupMutation();
  const [getGroupCustomerConversationsAPI] = useLazyGetGroupMembersQuery();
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
          groupId,
          pageNo: pageNo || 1,
          pageSize: pageSize || 10,
          sellerWorkspaceId: workspaceId,
          isConversation: true,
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
      const tempItems = Array.from(items);
      const [reorderedItem] = newItems.splice(sourceIndex, 1);
      newItems.splice(destinationIndex, 0, reorderedItem);

      setItems(newItems);

      try {
        const data = await updateCustomerFunnelGroupAPI({
          body: {
            action: 'reorder_groups',
            data: {
              funnelId,
              groups: tempItems.map((item, index) => {
                if (index === sourceIndex) {
                  return {
                    sequence: tempItems[destinationIndex]?.sequence,
                    groupId: item.id,
                  };
                } else if (index === destinationIndex) {
                  return {
                    sequence: tempItems[sourceIndex]?.sequence,
                    groupId: item.id,
                  };
                }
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
            type: 'success',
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
          type: 'success',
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
