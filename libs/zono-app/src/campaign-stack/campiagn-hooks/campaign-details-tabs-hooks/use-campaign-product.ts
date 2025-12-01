import { useCallback, useEffect, useRef, useState } from 'react';
import {
  useGetCampaignProductsMutation,
  dispatch,
  ErrorVariants,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  showToast,
  useAppSelector,
  Product,
  ProductVariants,
  getSelectedIds,
  updateSelectedIds,
  useRemoveProductFromCampaignMutation,
  useCreateCampaignMutation,
  MobileSiftScreen,
  getMobileAppliedFilterByScreen,
  ListFilterKeys,
  getCampaignAudienceType,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../../../helpers';
import { isEmpty, uniqBy } from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Strings } from '../../../locales';

export const useCampaignProduct = (campaignId: string) => {
  const addProductModalRef = useRef<BottomSheetModal>(null);

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;
  const searchKey = useAppSelector(getSearchKey);
  const selectedProductItems = useAppSelector(getSelectedIds);
  const audienceType = useAppSelector(getCampaignAudienceType);

  const [isSelectedAll, setIsSelectedAll] = useState(false);
  const [campaignProduct, setCampaignProduct] = useState<ProductVariants[]>([]);
  const [localSelectedProductIds, setLocalSelectedProductIds] = useState<
    number[]
  >([]);

  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CAMPAIGN_PRODUCTS)
  );

  const [fetchCampaignProduct, campaignProductsResponse] =
    useGetCampaignProductsMutation();
  const [removeProductFromCampaign, removeProductFromCampaignResponse] =
    useRemoveProductFromCampaignMutation();
  const [createCampaignApi, createCampaignApiResponse] =
    useCreateCampaignMutation();

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  useEffect(() => {
    resetPageNo();
    setCampaignProduct([]);
  }, [searchKey]);

  const fetchCampaignProductApi = useCallback(() => {
    const categoryCodes =
      appliedFilters?.listFilter?.[ListFilterKeys.Category] || [];
    const divisionCodes =
      appliedFilters?.listFilter?.[ListFilterKeys.Division] || [];

    fetchCampaignProduct({
      campaignId,
      workspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: 20,
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      ...(searchKey ? { searchKey } : {}),
      ...(categoryCodes?.[0]?.id
        ? { categoryCodes: [categoryCodes?.[0]?.id] }
        : {}),
      ...(divisionCodes?.[0]?.id
        ? { divisionIds: [divisionCodes?.[0]?.id] }
        : {}),
    });
  }, [campaignId, pageNo, searchKey, appliedFilters]);

  useEffect(() => {
    if (!campaignId) return;
    fetchCampaignProductApi();
  }, [campaignId, pageNo, searchKey, appliedFilters]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      campaignProductsResponse.isSuccess &&
      campaignProductsResponse.data?.data?.products
    ) {
      const campaignProducts = campaignProductsResponse.data.data?.products;
      const variants = campaignProducts.flatMap(
        (p: Product) => p.productVariants || []
      );

      setCampaignProduct((prev) =>
        pageNo === 1
          ? variants
          : uniqBy([...prev, ...variants], 'productVariantId')
      );
    }
  }, [campaignProductsResponse, pageNo, config]);

  useEffect(() => {
    paginate(
      campaignProductsResponse,
      campaignProductsResponse?.data?.data?.products,
      () => {}
    );
  }, [campaignProductsResponse]);

  const handleEndReached = () => {
    if (!isEmpty(campaignProductsResponse?.data?.data?.products)) nextPage();
  };

  const onSelectAllPress = useCallback(() => {
    if (isSelectedAll) {
      setIsSelectedAll(false);
      setLocalSelectedProductIds([]);
    } else {
      setIsSelectedAll(true);
      const allIds = campaignProduct
        .map((item) => item.productVariantId)
        .filter((id): id is number => id !== undefined);
      setLocalSelectedProductIds(allIds);
    }
  }, [isSelectedAll, campaignProduct, selectedProductItems]);

  const onClearAllPress = () => {
    setIsSelectedAll(false);
    setLocalSelectedProductIds([]);
  };

  const onDeletePress = useCallback(
    (type: 'single' | 'multi', item?: ProductVariants) => {
      let productIds: number[] = [];
      if (type === 'single' && item?.productVariantId) {
        productIds = [item.productVariantId];
      } else if (type === 'multi') {
        productIds = localSelectedProductIds;
      }

      removeProductFromCampaign({
        campaignId,
        sellerWorkspaceId: workspaceId,
        productVariantIds: productIds,
      });
    },
    [campaignId, localSelectedProductIds]
  );

  useEffect(() => {
    if (
      removeProductFromCampaignResponse.isSuccess &&
      removeProductFromCampaignResponse.data
    ) {
      dispatch(
        showToast({
          message: `Product(s) Removed Successfully`,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      setLocalSelectedProductIds([]);
      fetchCampaignProductApi();
    }
  }, [removeProductFromCampaignResponse]);

  const handleProductSelection = useCallback((id: number) => {
    setLocalSelectedProductIds((prevIds) => {
      if (prevIds.includes(id)) {
        return prevIds.filter((item) => item !== id);
      } else {
        return [...prevIds, id];
      }
    });
  }, []);

  const onAddProductPress = useCallback(() => {
    setLocalSelectedProductIds([]);
    if (campaignProduct.length > 0) {
      const productDataIds = campaignProduct
        .map((item) => item?.productVariantId)
        .filter((id): id is number => id !== undefined);

      dispatch(updateSelectedIds(productDataIds));
    }

    addProductModalRef.current?.present();
  }, [campaignProduct]);

  const addCampaignProducts = () => {
    const formData = new FormData();
    formData.append('id', campaignId);
    // @ts-ignore
    formData.append('sendNow', false);

    if (localSelectedProductIds.length > 0) {
      localSelectedProductIds.forEach((id) => {
        formData.append('productVariants[]', String(id));
      });
    }

    createCampaignApi({
      workspaceId,
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      body: formData,
    });
  };

  useEffect(() => {
    if (createCampaignApiResponse.isSuccess && createCampaignApiResponse.data) {
      handleModalClose();
      dispatch(
        showToast({
          canDisplay: true,
          message: `${localSelectedProductIds.length} Product(s) Added Successfully`,
          responseStatus: 'Success',
          type: ErrorVariants.SUCCESS,
        })
      );
      fetchCampaignProductApi();
    } else if (createCampaignApiResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.SOMETHING_WENT_WRONG,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [createCampaignApiResponse]);

  const handleModalClose = () => {
    setLocalSelectedProductIds([]);
    addProductModalRef.current?.close();
  };

  return {
    audienceType,
    campaignProduct,
    isSelectedAll,
    onSelectAllPress,
    handleEndReached,
    onDeletePress,
    onClearAllPress,
    onAddProductPress,
    isLoading: pageNo === 1 && config.loading,
    pageLoading: pageNo !== 1 && config.paginatedLoading,
    deleteLoader: removeProductFromCampaignResponse.isLoading,
    addLoader: createCampaignApiResponse.isLoading,
    addProductModalRef,
    localSelectedProductIds,
    setLocalSelectedProductIds,
    handleProductSelection,
    addCampaignProducts,
  };
};
