import { useEffect, useState } from 'react';
import {
  ProductVariants,
  TrackEventType,
  dispatch,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateSelectedIds,
  useAppSelector,
  useGetCampaignProductsMutation,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../../helpers';
import { isEmpty } from 'lodash';
import { ChipItem } from '../../types';

export const useCampaignProduct = (
  campaignId: string,
  selectedHeaderOptionId: number
) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const searchKey = useAppSelector(getSearchKey);

  const [totalProducts, setTotalProducts] = useState<number>(0);
  const [productCategories, setProductCategories] = useState<ChipItem[]>([]);
  const [productVariantsData, setProductVariantsData] = useState<
    ProductVariants[]
  >([]);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([
    '',
  ]);

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const [fetchCampaignProduct, campaignProductsResponse] =
    useGetCampaignProductsMutation();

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
        ...(!isEmpty(selectedCategoryIds?.[0])
          ? { categoryCodes: selectedCategoryIds }
          : {}),
      });
    }
  }, [
    pageNo,
    campaignId,
    searchKey,
    selectedHeaderOptionId,
    selectedCategoryIds,
  ]);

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
      const categoryCodes =
        campaignProductsResponse.data?.data?.categoryCodes ?? [];

      setProductVariantsData((prevData) => {
        if (pageNo === 1) {
          return newVariants ?? [];
        } else {
          return [...prevData, ...(newVariants ?? [])];
        }
      });

      if (isEmpty(productCategories)) {
        const categoryChipItems = categoryCodes?.reduce((acc, filterItem) => {
          return [
            ...acc,
            {
              id: filterItem.categoryCode,
              value: filterItem.categoryName,
              eventType:
                `view_product_${filterItem.categoryName.toLowerCase()}` as TrackEventType,
            },
          ];
        }, [] as ChipItem[]);

        const updatedFilter = [{ id: '', value: 'All' }, ...categoryChipItems];
        setProductCategories(updatedFilter);
      }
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

  useEffect(() => {
    if (pageNo === 1) {
      setTotalProducts(campaignProductsResponse?.data?.data?.total ?? 0);
    }
  }, [campaignProductsResponse?.data?.data?.total, pageNo]);

  return {
    productVariantsData,
    pageNo,
    config,
    productCategories,
    handleProductEndReached,
    productCount: totalProducts,
    setSelectedCategoryIds,
    selectedCategoryIds,
    resetProductPage: resetPageNo,
  };
};
