import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerFunnelGroupsQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect } from 'react';

interface UseGrowDashboardConversationViewProps {
  id: string;
}
export const useGrowDashboardConversationView = ({
  id,
}: UseGrowDashboardConversationViewProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getConversationGroupAPI, getConversationGroupAPIResponse] =
    useLazyGetCustomerFunnelGroupsQuery();

  useEffect(() => {
    getConversationGroupAPI({
      funnelId: id,
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  }, [id]);
  return {
    getConversationGroupAPIResponse,
  };
};
