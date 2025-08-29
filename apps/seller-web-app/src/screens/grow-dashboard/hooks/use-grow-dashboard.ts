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
  // const { salseId, marketingId, conversationId } = useMemo(() => {
  //   const data = {};
  //   getCustomerFunnelAPIResponse?.data?.forEach((i) => {});
  // }, [getCustomerFunnelAPIResponse]);
  useEffect(() => {
    getCustomerFunnelsAPI({
      sellerWorkspaceId: workspaceId,
    });
  }, []);
  return { activeTab, setActiveTab };
};
