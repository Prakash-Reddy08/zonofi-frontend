import { DropResult } from '@hello-pangea/dnd';
import { GrowDashboardTabs } from '@zonofi/grow-stack';
import {
  getWorkspaceId,
  useAppSelector,
  useInitialzeFunnelMutation,
  useLazyGetCustomerFunnelsQuery,
  useUpdateCustomerFunnelGroupMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useState } from 'react';

export const useGrowDashboard = () => {
  const [activeTabId, setActiveTabId] = useState<string>('');
  const [activeTabName, setActiveTabName] = useState<string>('');
  const [tabs, setTabs] = useState<GrowDashboardTabs[]>([]);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getCustomerFunnelsAPI, getCustomerFunnelAPIResponse] =
    useLazyGetCustomerFunnelsQuery();
  const [initalizeFunnelsAPI, initalizeFunnelsAPIResponse] =
    useInitialzeFunnelMutation();
  const [updateFunnelSequenceAPI] = useUpdateCustomerFunnelGroupMutation();
  const [toastState, setToastState] = useState<{
    isOpen: boolean;
    message: string;
    type: 'success' | 'failure';
  }>({
    isOpen: false,
    message: '',
    type: 'success',
  });
  const { salesId, marketingId, conversationId } = useMemo(() => {
    const data = {
      salesId: '',
      marketingId: '',
      conversationId: '',
    };

    getCustomerFunnelAPIResponse?.data?.data?.funnels?.forEach((i) => {
      if (i.name === 'Marketing') {
        data['marketingId'] = i.id;
      }
      if (i.name === 'Sales') {
        data['salesId'] = i.id;
      }
      if (i.name === 'Conversations') {
        data['conversationId'] = i.id;
      }
    });
    setTabs(
      [...(getCustomerFunnelAPIResponse?.data?.data?.funnels || [])].sort(
        (a, b) => a.sequence - b.sequence
      )
    );
    setActiveTabId(
      (getCustomerFunnelAPIResponse?.data?.data?.funnels || [])?.[0]?.id || ''
    );
    setActiveTabName(
      (getCustomerFunnelAPIResponse?.data?.data?.funnels || [])?.[0]?.name || ''
    );
    return data;
  }, [getCustomerFunnelAPIResponse]);
  useEffect(() => {
    getCustomerFunnelsAPI({
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  useEffect(() => {
    let timer: any;
    if (toastState.isOpen) {
      timer = setTimeout(() => {
        setToastState({
          isOpen: false,
          message: '',
          type: 'success',
        });
      }, 3200);
    }
    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [toastState]);
  const initalizeFunnels = () => {
    initalizeFunnelsAPI({
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };
  const onDragEnd = async (result: DropResult) => {
    if (!result.destination) return;
    if (
      result.source.droppableId === result.destination.droppableId &&
      result.source.index === result.destination.index
    ) {
      return;
    }
    const tempTabs = Array.from(tabs);
    const newTabs = tabs
      .map((x, i) => {
        if (result.source.index === i) {
          return {
            ...x,
            sequence: tabs[result.destination.index].sequence,
          };
        } else if (result.destination.index === i) {
          return {
            ...x,
            sequence: tabs[result.source.index].sequence,
          };
        }
        return x;
      })
      .sort((a, b) => a.sequence - b.sequence);
    try {
      setTabs(newTabs);
      await updateFunnelSequenceAPI({
        body: {
          action: 'update_sequence',
          data: newTabs.map((x) => ({
            funnelId: x.id,
            sequence: x.sequence,
          })),
        },
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
      setToastState({
        isOpen: true,
        message: 'Funnel sequence updated successfully',
        type: 'success',
      });
    } catch (error) {
      setTabs(tempTabs);
      setToastState({
        isOpen: true,
        message: 'Failed to update funnel sequence',
        type: 'failure',
      });
    }
  };

  const fetchFunnelsData = () => {
    getCustomerFunnelsAPI({
      sellerWorkspaceId: workspaceId,
    });
  };
  return {
    activeTabId,
    setActiveTabId,
    activeTabName,
    setActiveTabName,
    salesId,
    marketingId,
    conversationId,
    getCustomerFunnelAPIResponse,
    tabs,
    setTabs,
    toastState,
    setToastState,
    onDragEnd,
    initalizeFunnels,
    initalizeFunnelsAPIResponse,
    fetchFunnelsData,
  };
};
