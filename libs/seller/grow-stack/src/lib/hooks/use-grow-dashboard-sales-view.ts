import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerFunnelGroupsQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect } from 'react';

interface UseGrowDashboardSalesViewProps {
  id: string;
}
export const useGrowDashboardSalesView = ({
  id,
}: UseGrowDashboardSalesViewProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getSalesGroupAPI, getSalesGroupAPIResponse] =
    useLazyGetCustomerFunnelGroupsQuery();

  useEffect(() => {
    getSalesGroupAPI({
      funnelId: id,
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  }, [id]);
  return {
    getSalesGroupAPIResponse,
  };
};
