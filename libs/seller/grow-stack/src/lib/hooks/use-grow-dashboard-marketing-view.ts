import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerFunnelGroupsQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect } from 'react';

interface UseGrowDashboardMarketingViewProps {
  id: string;
}
export const useGrowDashboardMarketingView = ({
  id,
}: UseGrowDashboardMarketingViewProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getMarketingGroupAPI, getMarketingGroupAPIResponse] =
    useLazyGetCustomerFunnelGroupsQuery();

  useEffect(() => {
    getMarketingGroupAPI({
      funnelId: id,
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  }, [id]);
  return {
    getMarketingGroupAPIResponse,
  };
};
