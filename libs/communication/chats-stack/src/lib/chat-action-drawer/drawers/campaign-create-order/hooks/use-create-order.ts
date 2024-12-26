import { getChatActionDrawer, getWorkspaceId, ProductVariant, useAppSelector, useLazyGetCampaignByIdQuery, useLazyGetCampaignDetailsV2Query } from '@zonofi/seller-rtk-store';
import React, { useState } from 'react';

export interface FormattedProduct {
  id: string;
  title: string;
  category: string[];
  price: number;
  offer: null;
  discount: null;
}

interface UseCreateOrderProps {
}

interface UseCreateOrderReturn {
  productsList: FormattedProduct[];
  campaignName: string;
}

export const useCreateOrder = ({}: UseCreateOrderProps = {}): UseCreateOrderReturn => {
  
const campaignId = useAppSelector(getChatActionDrawer)?.campaignId || '';
  
const [ getCampaigDetails, getCampaigDetailsResponse
] = useLazyGetCampaignDetailsV2Query();
const workspaceId = useAppSelector(getWorkspaceId);
const sellerWorkspaceId = useAppSelector(getWorkspaceId);
const customerId = useAppSelector(getChatActionDrawer)?.channelId;

React.useEffect(() => {
  getCampaigDetails({params: {campaignId, customerId, includeProducts: true, sellerWorkspaceId: workspaceId}, workspaceId});
}, [campaignId]);


    const productsList = getCampaigDetailsResponse?.data?.data?.productVariants;

  const formattedProducts = React.useMemo(() => {
    if (!productsList) return [];
    
    return productsList.map((product): FormattedProduct => ({
      id: product.productVariants[0]?.id.toString(),
      title: product.productVariants[0]?.name,
      category: product.productVariants[0]?.categories.map((category) => category.categoryName) || [],
      price: product.productVariants[0]?.MRP / 100,
      offer: null,
      discount: null,
    }));
  }, [productsList]);

  return {
    productsList: formattedProducts,
    campaignName: getCampaigDetailsResponse?.data?.data?.campaignName,
  };
};
