import { DropResult } from '@hello-pangea/dnd';
import { GrowDashboardTabs, triggerToastMessage } from '@zonofi/grow-stack';
import {
  getWorkspaceId,
  useAppSelector,
  useInitialzeFunnelMutation,
  useLazyGetCustomerFunnelsQuery,
  useUpdateCustomerFunnelGroupMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export const useGrowDashboard = () => {
  const [activeTabId, setActiveTabId] = useState<string>('');
  const [activeTabName, setActiveTabName] = useState<string>('');
  const [tabs, setTabs] = useState<GrowDashboardTabs[]>([]);
  const params = useParams();
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getCustomerFunnelsAPI, getCustomerFunnelAPIResponse] =
    useLazyGetCustomerFunnelsQuery();
  const [initalizeFunnelsAPI, initalizeFunnelsAPIResponse] =
    useInitialzeFunnelMutation();
  const [updateFunnelSequenceAPI] = useUpdateCustomerFunnelGroupMutation();
  const [isListView, setIsListView] = useState(false);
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
    if (params.funnelName === '*') return data;
    const foundFunnel = getCustomerFunnelAPIResponse?.data?.data?.funnels?.find(
      (i) => i.name === params.funnelName
    );

    getCustomerFunnelAPIResponse?.data?.data?.funnels?.forEach((i) => {
      if (i.type === 'marketing') {
        data['marketingId'] = i.id;
      }
      if (i.type === 'sales') {
        data['salesId'] = i.id;
      }
      if (i.type === 'conversation') {
        data['conversationId'] = i.id;
      }
    });
    setTabs(
      [...(getCustomerFunnelAPIResponse?.data?.data?.funnels || [])].sort(
        (a, b) => a.sequence - b.sequence
      )
    );
    setActiveTabId(foundFunnel?.id);
    setActiveTabName(foundFunnel?.name);
    return data;
  }, [getCustomerFunnelAPIResponse, params]);
  const updateFunnelName = (newFunnelName) => {
    navigate(`/admin/grow-dashboard/${newFunnelName}`);
  };
  const onChangeActiveTab = (tabId: string) => {
    const funnel = getCustomerFunnelAPIResponse?.data?.data?.funnels?.find(
      (i) => i.id === tabId
    );
    if (funnel) {
      updateFunnelName(funnel.name);
    }
  };
  useEffect(() => {
    if (getCustomerFunnelAPIResponse.isSuccess) {
      if (params.funnelName === ':funnelName') {
        const funnel = getCustomerFunnelAPIResponse?.data?.data?.funnels?.find(
          (i) => i.name === params.funnelName
        );
        if (funnel) {
          updateFunnelName(funnel.name);
        } else {
          updateFunnelName(
            getCustomerFunnelAPIResponse?.data?.data?.funnels?.[0]?.name
          );
        }
      }
    }
  }, [getCustomerFunnelAPIResponse, params.funnelId]);
  useEffect(() => {
    getCustomerFunnelsAPI({
      sellerWorkspaceId: workspaceId,
    });
  }, []);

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
      triggerToastMessage({
        message: 'Funnel sequence updated successfully',
        type: 'success',
      });
    } catch (error) {
      setTabs(tempTabs);
      triggerToastMessage({
        message: 'Failed to update funnel sequence',
        type: 'error',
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
    onDragEnd,
    initalizeFunnels,
    initalizeFunnelsAPIResponse,
    fetchFunnelsData,
    isListView,
    setIsListView,
    onChangeActiveTab,
  };
};
