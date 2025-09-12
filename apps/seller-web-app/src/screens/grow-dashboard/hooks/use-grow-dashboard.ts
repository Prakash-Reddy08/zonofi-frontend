import { GrowDashboardTabs } from '@zonofi/grow-stack';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerFunnelsQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useState } from 'react';

export const useGrowDashboard = () => {
  const [activeTabId, setActiveTabId] = useState<string>('');
  const [tabs, setTabs] = useState<GrowDashboardTabs[]>([]);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getCustomerFunnelsAPI, getCustomerFunnelAPIResponse] =
    useLazyGetCustomerFunnelsQuery();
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
  return {
    activeTabId,
    setActiveTabId,
    salesId,
    marketingId,
    conversationId,
    getCustomerFunnelAPIResponse,
    tabs,
    setTabs,
    toastState,
    setToastState,
  };
};
