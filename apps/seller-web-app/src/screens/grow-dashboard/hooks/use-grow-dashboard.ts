import { DropResult } from '@hello-pangea/dnd';
import { GrowDashboardTabs, triggerToastMessage } from '@zonofi/grow-stack';
import {
  getWorkspaceId,
  useAppSelector,
  useDeleteFunnelMutation,
  useInitialzeFunnelMutation,
  useLazyGetCustomerFunnelsQuery,
  useUpdateCustomerFunnelGroupMutation,
  useUpdateFunnelMutation,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES } from '@zonofi/shared';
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
  const [updateFunnelAPI, updateFunnelResponse] = useUpdateFunnelMutation();
  const [editFunnelAPI, editFunnelAPIResponse] =
    useUpdateCustomerFunnelGroupMutation();
  const [updateFunnelSequenceAPI] = useUpdateCustomerFunnelGroupMutation();
  const [isListView, setIsListView] = useState(false);
  const [deleteFunnelAPI, deleteFunnelAPIResponse] = useDeleteFunnelMutation();
  const [openFunnelSettings, setOpenFunnelSettings] = useState(false);
  const conversationId = useMemo(() => {
    let conversationId = '';
    getCustomerFunnelAPIResponse?.data?.data?.funnels?.forEach((i) => {
      if (i.type === 'conversation') {
        conversationId = i.id;
      }
    });
    return conversationId;
  }, [getCustomerFunnelAPIResponse]);
  const updateFunnelName = (newFunnelName: string) => {
    if (params.funnelName !== newFunnelName) {
      navigate(`/admin/grow-dashboard/${newFunnelName}`);
    }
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
    if (!getCustomerFunnelAPIResponse.isSuccess) return;

    const funnels = getCustomerFunnelAPIResponse.data?.data?.funnels || [];
    if (!funnels.length) return;

    setTabs([...funnels].sort((a, b) => a.sequence - b.sequence));

    const foundFunnel = funnels.find((f) => f.name === params.funnelName);

    if (foundFunnel) {
      setActiveTabId(foundFunnel.id);
      setActiveTabName(foundFunnel.name);
    } else {
      const firstFunnel = funnels[0];
      setActiveTabId(firstFunnel.id);
      setActiveTabName(firstFunnel.name);
      navigate(`/admin/grow-dashboard/${firstFunnel.name}`, { replace: true });
    }
  }, [getCustomerFunnelAPIResponse, params.funnelName, navigate]);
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
    let newItems = Array.from(tabs);
    const [reorderedItem] = newItems.splice(result.source.index, 1);
    newItems.splice(result.destination.index, 0, reorderedItem);
    newItems = newItems.map((item, i) => {
      return {
        ...item,
        sequence: i + 1,
      };
    });
    try {
      setTabs(newItems);
      await updateFunnelSequenceAPI({
        body: {
          action: 'update_sequence',
          data: newItems.map((x) => ({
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
      fetchFunnelsData();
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

  const createNewFunnel = (name: string) => {
    updateFunnelAPI({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        name,
        type: 'user_created',
        description: '',
        sequence: tabs.at(-1)?.sequence + 1 || 1,
      },
    });
  };
  const updateFunnel = (id: string, name: string) => {
    editFunnelAPI({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        action: 'rename_funnel',
        data: {
          name,
          funnelId: id,
        },
      },
    });
  };
  const deleteFunnel = (funnelId: string) => {
    deleteFunnelAPI({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      funnelId,
    });
  };
  useEffect(() => {
    if (updateFunnelResponse.isSuccess) {
      triggerToastMessage({
        message: updateFunnelResponse.originalArgs?.body?.id
          ? `Funnel renamed to ${updateFunnelResponse.originalArgs?.body?.name} successfully`
          : `Funnel ${updateFunnelResponse.originalArgs?.body?.name} created successfully`,
        type: 'success',
      });
      fetchFunnelsData();
    }
    if (updateFunnelResponse.isError) {
      triggerToastMessage({
        message:
          (updateFunnelResponse?.error as any)?.data?.message ||
          `Funnel creation failed`,
        type: 'error',
      });
    }
  }, [updateFunnelResponse]);

  useEffect(() => {
    if (editFunnelAPIResponse.isSuccess) {
      triggerToastMessage({
        message: `Funnel renamed successfully`,
        type: 'success',
      });
      fetchFunnelsData();
    }
    if (editFunnelAPIResponse.isError) {
      triggerToastMessage({
        message: `Funnel renaming failed`,
        type: 'error',
      });
    }
  }, [editFunnelAPIResponse]);
  useEffect(() => {
    if (deleteFunnelAPIResponse.isSuccess) {
      triggerToastMessage({
        message: `Funnel deleted successfully`,
        type: 'success',
      });
      fetchFunnelsData();
    }
    if (deleteFunnelAPIResponse.isError) {
      triggerToastMessage({
        message: `Funnel deletion failed`,
        type: 'error',
      });
    }
  }, [deleteFunnelAPIResponse]);

  useEffect(() => {
    if (isListView) {
      navigate(ALL_ROUTES.GROW_DASHBOARD.method('Conversations'), {
        replace: true,
      });
    }
  }, [isListView]);

  useEffect(() => {
    if (params.funnelName !== 'Conversations') {
      setIsListView(false);
    }
  }, [params.funnelName]);
  return {
    activeTabId,
    setActiveTabId,
    activeTabName,
    setActiveTabName,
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
    createNewFunnel,
    updateFunnelResponse,
    editFunnelAPIResponse,
    updateFunnel,
    deleteFunnel,
    openFunnelSettings,
    setOpenFunnelSettings,
  };
};
