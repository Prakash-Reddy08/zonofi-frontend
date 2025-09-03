import {
  CustomerFunnelGroupsResponse,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerFunnelGroupsQuery,
  useUpdateCustomerFunnelGroupMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';
import { DropResult } from '@hello-pangea/dnd';
interface UseGrowDashboardMarketingViewProps {
  id: string;
}

export const useGrowDashboardMarketingView = ({
  id,
}: UseGrowDashboardMarketingViewProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getMarketingGroupAPI, getMarketingGroupAPIResponse] =
    useLazyGetCustomerFunnelGroupsQuery();
  const [updateCustomerFunnelGroupAPI, updateCustomerFunnelGroupAPIResponse] =
    useUpdateCustomerFunnelGroupMutation();
  const [items, setItems] = useState<CustomerFunnelGroupsResponse>([]);

  // Handle group reordering
  const handleDragEnd = (sourceIndex: number, destinationIndex: number) => {
    const newItems = Array.from(items);
    const [reorderedItem] = newItems.splice(sourceIndex, 1);
    newItems.splice(destinationIndex, 0, reorderedItem);

    setItems(newItems);

    updateCustomerFunnelGroupAPI({
      funnelId: id,
      body: {
        groupId: reorderedItem.groupId,
        sequence: destinationIndex + 1,
      },
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };

  // Handle item movement between groups
  const handleItemMove = (
    draggableId: string,
    sourceGroupId: string,
    destinationGroupId: string,
    sourceIndex: number,
    destinationIndex: number
  ) => {
    // If moving within the same group, just reorder
    if (sourceGroupId === destinationGroupId) {
      // Handle reordering within the same group
      // This would require additional API endpoints for item reordering
      console.log('Reordering within same group:', {
        draggableId,
        sourceIndex,
        destinationIndex,
      });
      return;
    }

    // Moving between different groups
    setItems((prevItems) => {
      const newItems = [...prevItems];
      const sourceGroupIndex = newItems.findIndex(
        (group) => group.groupId === sourceGroupId
      );
      const destGroupIndex = newItems.findIndex(
        (group) => group.groupId === destinationGroupId
      );

      if (sourceGroupIndex === -1 || destGroupIndex === -1) return prevItems;

      // This is a simplified example - you'll need to implement the actual logic
      // based on your data structure and API requirements
      console.log('Moving item between groups:', {
        draggableId,
        sourceGroupId,
        destinationGroupId,
        sourceIndex,
        destinationIndex,
      });

      // You would need to:
      // 1. Remove the item from the source group
      // 2. Add the item to the destination group
      // 3. Make API calls to update the backend

      // For now, we'll just log the action
      // Implement the actual logic based on your CustomerGroupMember structure

      return newItems;
    });

    // Make API call to move item between groups
    // This would require additional API endpoints
    // Example:
    /*
    moveItemBetweenGroupsAPI({
      itemId: draggableId,
      sourceGroupId,
      destinationGroupId,
      newPosition: destinationIndex,
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
    */
  };
  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId, type } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    if (type === 'GROUP') {
      handleDragEnd(source.index, destination.index);
      return;
    }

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

  useEffect(() => {
    if (getMarketingGroupAPIResponse?.data) {
      setItems(
        [...(getMarketingGroupAPIResponse?.data || [])]?.sort(
          (a, b) => a.sequence - b.sequence
        )
      );
    }
  }, [getMarketingGroupAPIResponse?.data]);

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
    onDragEnd,
  };
};
