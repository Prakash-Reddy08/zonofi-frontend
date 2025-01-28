import {
  getChatActionDrawer,
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  useGetCampaignProductsMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';

interface useRecommendedProductsProps {
  callCartAPI: (val: {
    workspaceId: string;
    customerId: string;
    sellerWorkspaceId: string;
  }) => void;
}

export const useRecommendedProducts = ({
  callCartAPI,
}: useRecommendedProductsProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentChannel = useAppSelector(getCurrentChannel);
  const actionDrawer = useAppSelector(getChatActionDrawer);

  const campaignId = actionDrawer?.entityId as string;

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(40);
  const [searchQuery, setSearchQuery] = useState('');

  const [fetchCampaignProducts, fetchCampaignProductsResponse] =
    useGetCampaignProductsMutation();

  useEffect(() => {
    fetchCampaignProducts({
      workspaceId: workspaceId,
      campaignId,
      sellerWorkspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: pageSize,
    });
  }, [searchQuery, pageNo, pageSize]);

  useEffect(() => {
    if (fetchCampaignProductsResponse?.isSuccess) {
      callCartAPI({
        workspaceId,
        customerId: currentChannel?.customerId || '',
        sellerWorkspaceId: workspaceId,
      });
    }
  }, [fetchCampaignProductsResponse]);

  return {
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    searchQuery,
    setSearchQuery,
    fetchCampaignProductsResponse,
  };
};
