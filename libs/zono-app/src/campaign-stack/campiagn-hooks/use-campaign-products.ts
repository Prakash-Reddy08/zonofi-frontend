import { useEffect, useState } from 'react';
import {
  InputItem,
  ListFilterKeys,
  MobileSiftScreen,
  ProductVariants,
  TrackEventType,
  dispatch,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateMobileFiltersByScreen,
  updateSelectedIds,
  useAppSelector,
  useGetCampaignProductsMutation,
  getMobileAppliedFilterByScreen,
  getMobileFilterByScreen,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../../helpers';
import { isEmpty } from 'lodash';
import { getSelectedMobileFilterIds } from '../../smart-filter';

export const useCampaignProduct = (
  campaignId: string,
  selectedHeaderOptionId: number
) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const searchKey = useAppSelector(getSearchKey);

  const [totalProducts, setTotalProducts] = useState<number>(0);
  const [productVariantsData, setProductVariantsData] = useState<
    ProductVariants[]
  >([]);

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const [fetchCampaignProduct, campaignProductsResponse] =
    useGetCampaignProductsMutation();

  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CAMPAIGN_PRODUCTS)
  );
  const productFilters = useAppSelector(
    getMobileFilterByScreen(MobileSiftScreen.CAMPAIGN_PRODUCTS)
  );
  const selectedCategoryIds = getSelectedMobileFilterIds(
    appliedFilters,
    ListFilterKeys.CampaignProductCategories
  )[0];
  
  useEffect(() => {
    resetPageNo();
  }, [searchKey]);
  
  useEffect(() => {
    if (campaignId && selectedHeaderOptionId === 1) {
      fetchCampaignProduct({
        campaignId,
        workspaceId,
        pageNo,
        pageSize: 20,
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
        ...(searchKey ? { searchKey } : {}),
        ...(!isEmpty(selectedCategoryIds)
          ? {
              categoryCodes: Array.isArray(selectedCategoryIds)
                ? selectedCategoryIds
                : [selectedCategoryIds],
            }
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

      if (
        isEmpty(
          productFilters.filters.listFilter?.[
            ListFilterKeys.CampaignProductCategories
          ]
        )
      ) {
        const categoryChipItems = categoryCodes?.reduce((acc, filterItem) => {
          return [
            ...acc,
            {
              id: filterItem.categoryCode,
              value: filterItem.categoryName,
              eventType:
                `view_product_${filterItem.categoryName.toLowerCase()}` as TrackEventType,
              selected: false,
            },
          ];
        }, [] as InputItem[]);

        const updatedFilter = [
          { id: '', value: 'All', selected: true, isDefault: true },
          ...categoryChipItems,
        ];

        dispatch(
          updateMobileFiltersByScreen({
            screen: MobileSiftScreen.CAMPAIGN_PRODUCTS,
            filter: {
              listFilter: {
                [ListFilterKeys.CampaignProductCategories]: {
                  multiSelect: false,
                  value: updatedFilter,
                },
              },
            },
          })
        );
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
    handleProductEndReached,
    productCount: totalProducts,
    selectedCategoryIds,
  };
};
