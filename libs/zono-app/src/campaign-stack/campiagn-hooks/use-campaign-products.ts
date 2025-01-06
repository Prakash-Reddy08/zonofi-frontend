import {
  ProductVariantStateData,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useGetCampaignProductsMutation,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../../helpers';
import { useEffect, useState } from 'react';
import { transformCampaignProducts } from '../campaign-details';
import { isEmpty } from 'lodash';

export const useCampaignProduct = (
  campaignId: string,
  selectedHeaderOptionId: number
) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const [fetchCampaignProduct, campaignProductsResponse] =
    useGetCampaignProductsMutation();

  const [productVariantsData, setProductVariantsData] = useState<
    ProductVariantStateData[]
  >([]);

  useEffect(() => {
    resetPageNo();
  }, []);

  useEffect(() => {
    if (campaignId && selectedHeaderOptionId === 1) {
      fetchCampaignProduct({
        campaignId,
        workspaceId: workspaceId,
        pageNo: pageNo,
        pageSize: 20,
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
      });
    }
  }, [campaignId, selectedHeaderOptionId]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      campaignProductsResponse?.data?.data?.products
    ) {
      const transformedData = transformCampaignProducts(
        campaignProductsResponse?.data?.data?.products || []
      );
      const newVariants = transformedData.flatMap(
        (product) => product.productVariants
      );

      setProductVariantsData((prevData) => {
        if (pageNo === 1) {
          return newVariants ?? [];
        } else {
          return [...prevData, ...(newVariants ?? [])];
        }
      });
    }
  }, [campaignProductsResponse, config]);

  useEffect(() => {
    paginate(
      campaignProductsResponse,
      campaignProductsResponse?.data?.data?.products,
      () => {}
    );
  }, [campaignProductsResponse]);

  const handleProductEndReached = () => {
    if (!isEmpty(campaignProductsResponse?.data?.data?.products)) {
      nextPage();
    }
  };

  return {
    productVariantsData,
    pageNo,
    config,
    handleProductEndReached,
    productCount: campaignProductsResponse?.data?.data?.total ?? 0,
  };
};
