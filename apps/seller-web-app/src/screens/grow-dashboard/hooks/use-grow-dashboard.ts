import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerFunnelsQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useState } from 'react';

export const useGrowDashboard = () => {
  const [activeTab, setActiveTab] = useState(1);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getCustomerFunnelsAPI, getCustomerFunnelAPIResponse] =
    useLazyGetCustomerFunnelsQuery();
  const { salesId, marketingId, conversationId } = useMemo(() => {
    const data = {
      salesId: '',
      marketingId: '',
      conversationId: '',
    };
    getCustomerFunnelAPIResponse?.data?.forEach((i) => {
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
    return data;
  }, [getCustomerFunnelAPIResponse]);
  useEffect(() => {
    getCustomerFunnelsAPI({
      sellerWorkspaceId: workspaceId,
    });
  }, []);
  return {
    activeTab,
    setActiveTab,
    salesId,
    marketingId,
    conversationId,
    getCustomerFunnelAPIResponse,
  };
};
