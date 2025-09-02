import {
  CustomerFunnelGroupsResponse,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerFunnelGroupsQuery,
  useUpdateCustomerFunnelGroupMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';
import {
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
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

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = items.findIndex((item) => item.groupId === active.id);
      const newIndex = items.findIndex((item) => item.groupId === over?.id);
      setItems((items) => {
        return arrayMove(items, oldIndex, newIndex);
      });
      updateCustomerFunnelGroupAPI({
        funnelId: id,
        body: {
          groupId: active.id.toString(),
          sequence: newIndex + 1,
        },
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    }
  }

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
  }, [id]);
  return {
    getMarketingGroupAPIResponse,
    items,
    sensors,
    handleDragEnd,
  };
};
