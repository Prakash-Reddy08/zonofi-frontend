// ProductDetails.jsx
import React, { useEffect, useMemo } from 'react';
import './product-details-screen.scss';
import {
  ProductDetailsPageV1,
  ProductDetailsPageV2,
} from '@zonofi/zono-money-whatsapp-stack';
import {
  ConfigModule,
  getCustomerInvite,
  ProductDetailsPageView,
  useAppSelector,
  useGetConfigDetailsMutation,
} from '@zonofi/zono-money-store';

export const ProductDetailsScreen = () => {
  const inviteData = useAppSelector(getCustomerInvite);
  const workspaceId = inviteData?.seller?.workspaceId;

  const [getConfigAPI, getConfigAPIResponse] = useGetConfigDetailsMutation();

  const pdpType = useMemo(() => {
    return (
      getConfigAPIResponse?.data?.config?.productDetailsPage ||
      ProductDetailsPageView.FacetView
    );
  }, [getConfigAPIResponse]);

  useEffect(() => {
    getConfigAPI({
      workspaceId: workspaceId,
      module: ConfigModule.CATALOGUE,
      rollback: false,
    });
  }, [workspaceId]);

  switch (pdpType) {
    case ProductDetailsPageView.FacetView:
      return <ProductDetailsPageV1 />;
    case ProductDetailsPageView.VariantView:
      return <ProductDetailsPageV2 />;
    default:
      return <ProductDetailsPageV1 />;
  }
};
