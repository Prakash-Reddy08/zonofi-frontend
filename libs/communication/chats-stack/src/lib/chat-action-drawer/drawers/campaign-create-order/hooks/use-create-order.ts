import {
  getChatActionDrawer,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCampaignDetailsV2Query,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';

export interface FormattedProduct {
  id: string;
  title: string;
  category: string[];
  price: number;
  offer: null;
  discount: null;
}

export const useCreateOrder = () => {
  const campaignId = useAppSelector(getChatActionDrawer)?.entityId || '';

  const [getCampaigDetails, getCampaigDetailsResponse] =
    useLazyGetCampaignDetailsV2Query();
  const workspaceId = useAppSelector(getWorkspaceId);
  const customerId = useAppSelector(getChatActionDrawer)?.channelId;

  const formattedProducts = React.useMemo(() => {
    if (!getCampaigDetailsResponse?.data?.data?.productVariants) return [];

    return getCampaigDetailsResponse?.data?.data?.productVariants.map(
      (product): FormattedProduct => ({
        id: product.productVariants[0]?.id.toString(),
        title: product.productVariants[0]?.name,
        category:
          product.productVariants[0]?.categories.map(
            (category) => category.categoryName
          ) || [],
        price: product.productVariants[0]?.MRP / 100,
        offer: null,
        discount: null,
      })
    );
  }, [getCampaigDetailsResponse?.data?.data?.productVariants]);

  useEffect(() => {
    getCampaigDetails({
      params: {
        campaignId,
        customerId,
        includeProducts: true,
        sellerWorkspaceId: workspaceId,
      },
      workspaceId,
    });
  }, [campaignId]);

  return {
    productsList: formattedProducts,
    campaignName: getCampaigDetailsResponse?.data?.data?.campaignName,
  };
};
