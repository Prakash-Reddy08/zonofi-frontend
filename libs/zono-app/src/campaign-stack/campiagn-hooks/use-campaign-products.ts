import {
  ProductVariants,
  dispatch,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateSelectedIds,
  useAppSelector,
  useGetCampaignProductsMutation,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../../helpers';
import { useEffect, useState } from 'react';
import { isEmpty } from 'lodash';

export const useCampaignProduct = (
  campaignId: string,
  selectedHeaderOptionId: number
) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const searchKey = useAppSelector(getSearchKey);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const [fetchCampaignProduct, campaignProductsResponse] =
    useGetCampaignProductsMutation();

  const [productVariantsData, setProductVariantsData] = useState<
    ProductVariants[]
  >([]);

  useEffect(() => {
    resetPageNo();
  }, [searchKey]);

  useEffect(() => {
    if (campaignId && selectedHeaderOptionId === 1) {
      fetchCampaignProduct({
        campaignId,
        workspaceId: workspaceId,
        pageNo: pageNo,
        pageSize: 20,
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
        ...(searchKey ? { searchKey } : {}),
      });
    }
  }, [pageNo, campaignId, searchKey, selectedHeaderOptionId]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      campaignProductsResponse?.data?.data?.products
    ) {
      const newVariants =
        campaignProductsResponse?.data?.data?.products.flatMap(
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

  useEffect(() => {
    if (productVariantsData.length > 0) {
      const productDataIds = productVariantsData
        .filter((item) => item.productVariantId != null)
        .map((item) => item.productVariantId as number);

      dispatch(updateSelectedIds(productDataIds));
    }
  }, [productVariantsData]);

  return {
    productVariantsData,
    pageNo,
    config,
    handleProductEndReached,
    productCount: campaignProductsResponse?.data?.data?.total ?? 0,
  };
};
